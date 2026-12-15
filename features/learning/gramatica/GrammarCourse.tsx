"use client";
import { useEffect, useRef, useState } from "react";
import { allGramaticaLessons as gramaticaLessons, diagnosticPassed, grammarAnswerCorrect, grammarExitResult, grammarTasks, type GrammarLesson } from "../../content/gramatica-ativa";
import { LegacyLessonLink } from "../../practice/LegacyLessonLink";
import { Button } from "@/shared/ui/Button";
import { currentGrammarTask } from "./session";
import { useGrammarSession } from "./use-grammar-session";
import styles from "./grammar.module.css";
import { GrammarVocabulary } from "./GrammarVocabulary";
import { vocabularyHref } from "../../content/gramatica-vocabulary";
import { StudyReview } from "../../cards/study-review/StudyReview";
import { reviewHref } from "../../cards/study-review/catalog";
import { GrammarWordBatch } from "./GrammarWordBatch";
import { firstGrammarUnits, wordBatchHref } from "./first-units";
import { mixedReviewSkills } from "../../content/gramatica-mixed-review";
import {pastGrammarUnits,grammarExplanationHref} from "./past-units";
import {futureGrammarUnits} from "./future-units";
import {GrammarDescription} from "./GrammarDescription";
import {CompactIcon} from "../../../shared/ui/CompactIcon";
import {LearningResultHeading,LearningResultStats} from "../../../shared/ui/LearningResult";
import {SavedStudyItemLibrary} from "../../cards/saved-items/SavedStudyItemLibrary";
import {GeneralPlan} from "../plan/GeneralPlan";
import {useProfileLearning} from "../../practice/profile-learning";
import {useSequenceCompletion} from "../plan/SequenceCompletion";

export function GrammarCourse({ slug, practiceOnly = false }: { slug?: string; practiceOnly?: boolean }) {
  if(slug==="saved")return <section><h1>Мои карточки из уроков</h1><p><LegacyLessonLink href={reviewHref()}>Повторять карточки →</LegacyLessonLink></p><SavedStudyItemLibrary/><LegacyLessonLink href="/learning/plan">К общему плану →</LegacyLessonLink></section>;
  const explanation=slug?.endsWith("/explanation")?gramaticaLessons.find(l=>`${l.slug}/explanation`===slug):undefined;
  if(explanation)return <GrammarExplanation lesson={explanation}/>;
  const wordUnit = slug?.match(/^words\/u(\d{2})$/);
  if (wordUnit && Number(wordUnit[1]) >= 1 && Number(wordUnit[1]) <= 54) return <GrammarWordBatch key={slug} unit={Number(wordUnit[1])} practiceOnly={practiceOnly} />;
  if (slug === "review") return <StudyReview practiceOnly={practiceOnly} />;
  const reviewUnit = slug?.match(/^review\/u(\d{2})$/);
  if (reviewUnit && Number(reviewUnit[1]) >= 1 && Number(reviewUnit[1]) <= 54) return <StudyReview key={slug} unit={Number(reviewUnit[1])} practiceOnly={practiceOnly} />;
  if (slug === "vocabulary") return <GrammarVocabulary practiceOnly={practiceOnly} />;
  const vocabularyUnit = slug?.match(/^vocabulary\/u(\d{2})$/);
  if (vocabularyUnit && Number(vocabularyUnit[1]) >= 1 && Number(vocabularyUnit[1]) <= 54) return <GrammarVocabulary key={slug} unit={Number(vocabularyUnit[1])} practiceOnly={practiceOnly} />;
  const lesson = gramaticaLessons.find((l) => l.slug === slug);
  if (slug && !lesson) return <section><h1>Урок не найден</h1><LegacyLessonLink href="/learning/plan">К общему плану</LegacyLessonLink></section>;
  if (lesson) return <GrammarLessonView key={lesson.id} lesson={lesson} practiceOnly={practiceOnly} />;
  return <GeneralPlan practiceOnly={practiceOnly}/>;
}
function GrammarExplanation({lesson}:{lesson:GrammarLesson}){
  return <section className={styles.course} data-lesson-surface="grammar"><LegacyLessonLink href="/learning/plan">← К общему плану</LegacyLessonLink><span className="tempo-kicker">Урок {lesson.unit} · Объяснение</span><h1><CompactIcon name="book"/>{lesson.title}</h1><article className={styles.card}><GrammarDescription lesson={lesson}/></article><LegacyLessonLink className={styles.next} href={wordBatchHref(lesson.unit)}>Разобрать слова урока →</LegacyLessonLink><LegacyLessonLink className={styles.next} href={`/learning/gramatica-ativa/${lesson.slug}`}>К проверке и практике →</LegacyLessonLink>{[...pastGrammarUnits,...futureGrammarUnits].find(l=>l.unit===lesson.unit)?.related.map(link=><LegacyLessonLink key={link.href} href={link.href}>{link.title} →</LegacyLessonLink>)}</section>;
}
function GrammarLessonView({ lesson, practiceOnly }: { lesson: GrammarLesson; practiceOnly: boolean }) {
  const sequence=useSequenceCompletion();
  const learner=useProfileLearning();
  const session = useGrammarSession(lesson, practiceOnly);
  const { view, busy, error } = session;
  const [answer, setAnswer] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const prompt = useRef<HTMLParagraphElement>(null);
  const task = view.status === "ready" ? currentGrammarTask(lesson, view.snapshot) : undefined;
  const stepKey = view.status === "ready" ? `${view.snapshot.phase}:${view.snapshot.index}` : view.status;
  useEffect(() => { (prompt.current ?? heading.current)?.focus({ preventScroll: true }); }, [stepKey]);
  const checked = view.status === "ready" && task && Object.hasOwn(view.snapshot.answers, task.id);
  const recorded = view.status === "ready" && task ? view.snapshot.answers[task.id] : undefined;
  const correct = task && recorded !== undefined && grammarAnswerCorrect(task, recorded);
  const nextLesson = gramaticaLessons.find((l) => l.unit === lesson.unit + 1);
  const exitMistakes = view.status === "summary" && view.snapshot ? grammarTasks(lesson, "exit").filter((t) => !grammarAnswerCorrect(t, view.snapshot!.answers[t.id] ?? "")) : [];
  return <section className={styles.course} data-lesson-surface="grammar">
    <LegacyLessonLink href="/learning/plan">← К общему плану</LegacyLessonLink>
    <span className="tempo-kicker">{lesson.checkpoint?"Повторение U01–U11":`Урок ${lesson.unit}`}{!learner?.profile.child&&" · Взрослый вариант"}</span>
    <h1 ref={heading} tabIndex={-1}><CompactIcon name="book"/>{lesson.title}</h1>
    <details className="lesson-support"><summary><CompactIcon name="words"/>Материалы урока</summary>
    {!lesson.checkpoint&&<><LegacyLessonLink href={vocabularyHref(lesson.unit)}>Слова и карточки урока {lesson.unit} →</LegacyLessonLink>
    <LegacyLessonLink href={wordBatchHref(lesson.unit)}>Быстро разобрать слова →</LegacyLessonLink>
    {firstGrammarUnits.find((l) => l.unit === lesson.unit) && <LegacyLessonLink href={`/learning/practice?lesson=${firstGrammarUnits.find((l) => l.unit === lesson.unit)!.lessonId}`}>Открыть прежнее объяснение и практику →</LegacyLessonLink>}</>}
    {[...pastGrammarUnits,...futureGrammarUnits].some(l=>l.unit===lesson.unit)&&<LegacyLessonLink href={grammarExplanationHref(lesson.slug)}>Открыть объяснение темы →</LegacyLessonLink>}
    </details>
    {lesson.checkpoint&&view.status!=="summary"&&<><details><summary>Как оценивается повторение</summary><p>{lesson.rule}</p></details><p className={styles.batchHint}>22 задания · можно прерваться и продолжить позже.</p></>}
    {practiceOnly && <p className={styles.notice}>Тренировка в демо: результат не сохраняется на сервере.</p>}
    {error && <div role="alert" data-state="wrong" className={styles.error}><p>{error}</p><Button variant="secondary" onClick={session.retry} disabled={busy}>Повторить сохранение</Button></div>}
    {view.status === "loading" && <p role="status">Загружаем прогресс…</p>}
    {view.status === "ready" && view.snapshot.phase === "rule" && <article className={styles.card}>
      <h2>{diagnosticPassed(lesson, view.snapshot.answers) ? "Коротко освежим правило" : "Разберёмся по шагам"}</h2>
      <GrammarDescription lesson={lesson}/>
      {lesson.vocabulary.length > 0 && <><h3>Выражения для урока</h3><dl>{lesson.vocabulary.map((v) => <div key={v.slug}><dt lang="pt-PT">{v.pt}</dt><dd>{v.ru}</dd></div>)}</dl></>}
      <details><summary>Что повторяем</summary><p>{lesson.review.join(" · ")}</p></details>
      <Button onClick={() => { setAnswer(""); session.next(); }} disabled={busy || !!error}>{diagnosticPassed(lesson, view.snapshot.answers) ? "К самостоятельной проверке" : "Перейти к практике"}</Button>
    </article>}
    {view.status === "ready" && task && <article className={styles.card}>
      <div className={styles.progress}><span>{view.snapshot.phase === "diagnostic" ? "Диагностика" : view.snapshot.phase === "guided" ? "Практика с объяснениями" : "Самостоятельная проверка"}</span><b>{view.snapshot.index + 1} / {grammarTasks(lesson, view.snapshot.phase === "rule" ? "guided" : view.snapshot.phase).length}</b></div>
      <p ref={prompt} tabIndex={-1} className={styles.prompt} id="grammar-prompt">{task.prompt}</p>
      {view.snapshot.phase === "exit" && <small>Оценивается первый ответ. После проверки появится объяснение.</small>}
      <form onSubmit={(e) => { e.preventDefault(); session.check(answer); }}>
        {task.options ? <fieldset disabled={busy || !!checked || !!error} className={styles.options}><legend className={styles.srOnly}>Варианты ответа</legend>{task.options.map((value) => <label key={value}><input type="radio" name="grammar-answer" value={value} checked={(recorded ?? answer) === value} onChange={() => setAnswer(value)} /><span lang={/[а-яё]/iu.test(value) ? "ru" : "pt-PT"}>{value}</span></label>)}</fieldset> : <label className={styles.inputLabel}>Ответ на португальском<input key={task.id} lang="pt-PT" aria-describedby="grammar-prompt" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={500} value={recorded ?? answer} disabled={busy || !!checked || !!error} onChange={(e) => setAnswer(e.target.value)} /></label>}
        {!checked && <Button type="submit" disabled={!answer.trim() || busy || !!error}><CompactIcon name="check"/>Проверить</Button>}
      </form>
      {checked && <div className={correct ? styles.feedback : styles.error} data-state={correct?"correct":"wrong"} role="status"><strong>{correct ? "Верно" : "Нужно повторить"}</strong>{!correct && <p>Ответ: <span lang="pt-PT">{task.answers[0]}</span></p>}<p>{task.explanation}</p></div>}
      {checked && <Button onClick={() => { setAnswer(""); session.next(); }} disabled={busy || !!error}>{view.snapshot.phase === "exit" && view.snapshot.index === grammarTasks(lesson,"exit").length-1 ? "Посмотреть итог" : "Дальше"}</Button>}
      {view.snapshot.phase !== "diagnostic" && lesson.vocabulary.length > 0 && <details><summary>Словарь урока</summary><dl>{lesson.vocabulary.map((v) => <div key={v.slug}><dt lang="pt-PT">{v.pt}</dt><dd>{v.ru}</dd></div>)}</dl></details>}
    </article>}
    {view.status === "summary" && <article data-learning-result className={styles.card}>
      {sequence?.grammar&&!view.snapshot&&<p>Это прежний сохранённый итог. Чтобы завершить этот шаг подборки новой попыткой, нажми «Повторить урок».</p>}
      <LearningResultHeading>{view.demonstrated ? "Получилось!" : "Проверка завершена — есть что повторить"}</LearningResultHeading>
      {!lesson.checkpoint&&view.snapshot && <LearningResultStats items={[{label:"Самостоятельная проверка",value:`${grammarExitResult(lesson, view.snapshot.answers).correct} из 5`}]}/>}
      <p>{lesson.checkpoint?"Результат по каждому навыку: два верных ответа, включая ввод, подтверждают его в этой проверке. Это не означает устойчивого освоения.":view.demonstrated ? lesson.canDo : "Нужно не менее 4 из 5 и верное ключевое задание. Повторите правило и попробуйте новую попытку."}</p>
      {lesson.checkpoint&&view.snapshot&&<ul className={styles.list}>{mixedReviewSkills.map(skill=>{
        const tasks=lesson.tasks.filter(task=>task.target===`grammar:ga1:${skill.slug}`);
        const correct=tasks.filter(task=>grammarAnswerCorrect(task,view.snapshot!.answers[task.id]??"")).length;
        return <li key={skill.slug}><h3>U{String(skill.unit).padStart(2,"0")} · {skill.title}</h3><p>{correct}/2 · {correct===2?"Получилось в этой проверке":"Стоит повторить"}</p><LegacyLessonLink href={`/learning/practice?lesson=${skill.foundation}`}>Открыть объяснение →</LegacyLessonLink><LegacyLessonLink href={`/learning/gramatica-ativa/${skill.slug}`}>Потренировать навык →</LegacyLessonLink></li>;
      })}</ul>}
      <p>{practiceOnly ? "Это результат текущей тренировки." : "Результат сохранён. Завершение урока не означает устойчивого освоения — вернитесь к теме после перерыва."}</p>
      {exitMistakes.length > 0 && <details className="lesson-support"><summary>Что повторить · {exitMistakes.length}</summary><ul>{exitMistakes.map((t) => <li key={t.id}><b>{t.prompt}</b><p>{t.explanation}</p><span lang="pt-PT">{t.answers[0]}</span></li>)}</ul></details>}
      {!practiceOnly && lesson.vocabulary.length > 0 && <details className="lesson-support"><summary>Выражения в карточки</summary><div className={styles.cards}>{lesson.vocabulary.map((v) => { const id = `study:chunk:ga1:${v.slug}`; const saved = session.savedIds.includes(id); return <Button key={id} variant="secondary" disabled={busy || saved || !!error} onClick={() => session.saveCard(id)}><span lang="pt-PT">{v.pt}</span> · {saved ? "Сохранено ✓" : "+ В карточки"}</Button>; })}</div></details>}
      <Button variant="secondary" onClick={() => { setAnswer(""); session.restart(); }} disabled={busy || !!error}>Повторить урок</Button>
      {learner&&!learner.profile.child?<LegacyLessonLink className={styles.next} href="/learning/plan">Продолжить общий план →</LegacyLessonLink>:nextLesson&&<LegacyLessonLink className={styles.next} href={`/learning/gramatica-ativa/${nextLesson.slug}`}>Урок {nextLesson.unit}: {nextLesson.title} →</LegacyLessonLink>}
    </article>}
    {busy && <p role="status">{practiceOnly ? "Проверяем…" : "Сохраняем…"}</p>}
  </section>;
}
