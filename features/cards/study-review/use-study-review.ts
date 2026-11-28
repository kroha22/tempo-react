"use client";
import { useCallback, useEffect, useReducer, useRef } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { HttpError } from "@/shared/http/request-json";
import { useQueryScope } from "@/shared/query/SessionQueryBoundary";
import { gradeStudyReview, loadStudyReviews } from "./api";
import type { StudyReviewCommand,StudyReviewRow } from "./contracts";
import type { ReviewGrade,ReviewProgress } from "../scheduler";
import { initialStudySession, studySessionReducer } from "./session";
import { studyReviewCardById } from "./catalog";
import {useProfileLearning} from "../../practice/profile-learning";
import {personalWordIdentity,personalWordRepresentative,projectPersonalWords,markPersonalWordPractice,ratePersonalWordIdentity} from "../../practice/personal-word-identity";
import {currentReviewTimestamp,scheduleReviewProgress} from "../scheduler";

export function useStudyReview(unit?: number,studyItemIds?:readonly string[]) {
  const scope = useQueryScope();
  const learner=useProfileLearning(),learnerRef=useRef(learner);
  useEffect(()=>{learnerRef.current=learner;},[learner]);
  const fallback=(id:string)=>{
    const row=personalWordRepresentative(learnerRef.current?.learning.wordDeck??[],`study:${id}`);
    return row?.owner==="word"&&row.progress?row:undefined;
  };
  const key = ["cards", scope.scopeKey, "study-reviews"] as const;
  const query = useQuery({ queryKey: key, enabled: !scope.blocked, queryFn: ({ signal }) => loadStudyReviews(signal), staleTime: 0 });
  const selectedRows=useCallback((rows:StudyReviewRow[])=>{
    const groups=new Map(projectPersonalWords(learnerRef.current?.learning.wordDeck??[]).map(row=>[personalWordIdentity(row),row]));
    return rows.filter(row=>!studyItemIds||studyItemIds.includes(row.studyItemId)).map(row=>{
    const old=groups.get(`study:${row.studyItemId}`);
    // View only: do not write fallback progress or synthetic versions to IndexedDB/API.
    const progress=old?.owner==="word"&&old.progress&&old.progress.lastGrade!==null?{...old.progress,lastGrade:old.progress.lastGrade,cardId:row.reviewItemId}:row.progress;
    return {...row,progress:progress&&old?.needsPractice?{...progress,due:0}:progress};
  });},[studyItemIds]);
  const [state, dispatch] = useReducer(studySessionReducer, initialStudySession);
  const busy = useRef(false);
  const localIntent=useRef<{eventId:string;ownerId:string;updatedAt:number;at:number;progress:ReviewProgress}|null>(null);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const mutation = useMutation({
    mutationKey: ["cards", scope.scopeKey, "grade-study-item"],
    mutationFn: async (command: StudyReviewCommand) => {
      const old=fallback(command.studyItemId);
      if(!old)return {...await gradeStudyReview(command,scope.controller.signal),local:false};
      const current=learnerRef.current,row=query.data?.cards.find(row=>row.studyItemId===command.studyItemId);
      if(!current||!row||!scope.isActive())throw new Error("Inactive profile");
      if(localIntent.current?.eventId!==command.clientEventId){const at=currentReviewTimestamp();localIntent.current={eventId:command.clientEventId,ownerId:old.id,updatedAt:old.updatedAt,at,progress:scheduleReviewProgress(old.id,old.progress??undefined,command.grade,at)};}
      const intent=localIntent.current;
      if(!old.receipts.includes(command.clientEventId)&&(old.id!==intent.ownerId||old.updatedAt!==intent.updatedAt))throw new HttpError(409);
      const at=intent.at,prepared=old.receipts.includes(command.clientEventId)?old.progress:intent.progress;
      if(!prepared||prepared.lastGrade===null||!current.update(data=>({...data,wordDeck:ratePersonalWordIdentity(data.wordDeck??[],old.id,command.grade,at,prepared,command.clientEventId)})))throw new Error("Save failed");
      const card:StudyReviewRow={...row,progress:{...prepared,lastGrade:prepared.lastGrade as ReviewGrade,cardId:row.reviewItemId},reviewedAt:at};
      return {card,clientEventId:command.clientEventId,duplicate:false,local:true};
    },
    onMutate: async () => { await scope.client.cancelQueries({ queryKey: key }); },
    onSuccess: async (result,command) => {
      if(result.local)return;
      await scope.client.cancelQueries({ queryKey: key });
      if (!scope.isActive()) return;
      scope.client.setQueryData<Awaited<ReturnType<typeof loadStudyReviews>>>(key, (data) => data ? { ...data, serverNow: Math.max(data.serverNow, result.card.reviewedAt ?? 0), cards: data.cards.map((row) => row.studyItemId === result.card.studyItemId && result.card.version >= row.version ? result.card : row) } : undefined);
      const current=learnerRef.current,identity=`study:${command.studyItemId}`;
      if(current?.learning.wordDeck?.some(row=>personalWordIdentity(row)===identity&&row.needsPractice!==(command.grade===0))&&!current.update(data=>({...data,wordDeck:markPersonalWordPractice(data.wordDeck??[],identity,command.grade,result.card.reviewedAt??currentReviewTimestamp())})))throw new Error("Save failed");
    },
  });
  const empty = state.active === null;
  useEffect(() => {
    if (scope.blocked) return;
    if (query.data && query.isSuccess && query.fetchStatus === "idle" && (state.status === "loading" || state.status === "load-error" || (state.status === "ready" && empty))) dispatch({ type: "loaded", rows: selectedRows(query.data.cards), now: query.data.serverNow, unit });
    else if (query.isError && query.fetchStatus === "idle" && state.status === "loading") dispatch({ type: "load-error" });
  }, [query.data, query.isSuccess, query.isError, query.fetchStatus, state.status, empty, scope.blocked, unit,selectedRows]);

  // Refresh the empty queue at the next deadline; browser time never grades a card.
  useEffect(() => {
    if (state.status !== "ready" || state.active || !state.rows.length || scope.blocked) return;
    const nextDue = Math.min(...state.rows.flatMap((row) => (!unit || studyReviewCardById.get(row.studyItemId)?.units.includes(unit)) && row.progress && row.progress.due > state.now ? [row.progress.due] : []));
    if (!Number.isFinite(nextDue)) return;
    const timer = setTimeout(() => { void query.refetch(); }, Math.min(60000, Math.max(1000, nextDue - state.now)));
    return () => clearTimeout(timer);
  }, [state.status, state.active, state.rows, state.now, scope.blocked, query, unit]);

  async function persist(command: StudyReviewCommand) {
    if (busy.current || scope.blocked || !scope.isActive()) return;
    busy.current = true; dispatch({ type: "saving", command });
    try {
      const { card } = await mutation.mutateAsync(command);
      const latest = scope.client.getQueryData<Awaited<ReturnType<typeof loadStudyReviews>>>(key);
      if (mounted.current && scope.isActive()) dispatch({ type: "saved", card, now: Math.max(card.reviewedAt ?? state.now, latest?.serverNow ?? 0), latestRows: latest?selectedRows(latest.cards):undefined, unit });
    } catch (error) {
      if (mounted.current && scope.isActive()) dispatch({ type: "save-error", conflict: error instanceof HttpError && error.status === 409 });
    } finally { busy.current = false; }
  }
  function rate(grade: ReviewGrade) {
    if (state.status !== "ready" || !state.flipped || !state.active) return;
    void persist({ clientEventId: `review:${crypto.randomUUID()}`, studyItemId: state.active.studyItemId, expectedVersion: state.active.version, grade });
  }
  const reload = useCallback(() => {
    if (scope.blocked) { scope.retryAccess(); return; }
    if (busy.current) return;
    dispatch({ type: "reload" }); void query.refetch();
  }, [scope, query]);
  return { ...state, rate, flip: () => dispatch({ type: "flip" }), reload,
    localOwner:!!(state.active&&personalWordRepresentative(learner?.learning.wordDeck??[],`study:${state.active.studyItemId}`)?.progress),
    eligibleCount: state.rows.filter((row) => !unit || studyReviewCardById.get(row.studyItemId)?.units.includes(unit)).length,
    retry: () => { if (scope.blocked) scope.retryAccess(); else if (state.pending && state.status === "save-error") void persist(state.pending); else reload(); },
    accessBlocked: scope.blocked, refreshing: query.isFetching, refreshError: query.isError && state.status === "ready" };
}
