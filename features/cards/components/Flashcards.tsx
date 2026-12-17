"use client";
import {PersonalWordReview} from "../../practice/PersonalWordReview";
import {DeckStudyCard} from "./DeckStudyCard";
import {LearningBackButton} from "../../learning/components/LearningChrome";
import {CatalogThumbnail} from "../../practice/CatalogThumbnail";
import { basicWordCards } from "../data/basic-word-cards";
import {SchoolInstructionsDeck} from "./SchoolInstructionsDeck";

import { useEffect, useRef, useState } from "react";
import {
  hasLowerPresentationPriority,
  intervalLabel,
  nextInterval,
  type ReviewGrade,
} from "@/features/cards/scheduler";
import { verbCards } from "../data/verb-cards";
import { useReviewSession } from "../hooks/use-review-session";
import { EnsureCardsQueryScope } from "../query/CardsQueryBoundary";
import { Feedback } from "@/shared/ui/Feedback";
import { GeneralVocabularyDeck } from "./GeneralVocabularyDeck";

const gradeLabels: Array<{ grade: ReviewGrade; label: string; className: string }> = [
  { grade: 0, label: "Не знаю", className: "again" },
  { grade: 1, label: "Сложно", className: "hard" },
  { grade: 2, label: "Помню", className: "good" },
  { grade: 3, label: "Легко", className: "easy" },
];

export default function Flashcards({view}:{view?:string;onViewChange?:(view:string)=>void}={}){return <section className="cards-home"><LegacyFlashcards initialPersonal={view==="review"||view==="sources"}/></section>;}
export function LegacyFlashcards({initialPersonal=false}:{initialPersonal?:boolean}={}) {
  const [deck,setDeck]=useState<string|null>(initialPersonal?"personal":null);
  if(deck==="words")return <GeneralVocabularyDeck onBack={()=>setDeck(null)}/>;
  if(deck==="school")return <SchoolInstructionsDeck onBack={()=>setDeck(null)}/>;
  if(deck==="verbs")return <EnsureCardsQueryScope><ReviewCards onBack={()=>setDeck(null)}/></EnsureCardsQueryScope>;
  if(deck==="personal")return <section className="cards-workspace simple-word-deck" data-lesson-surface="cards"><header className="word-deck-heading"><LearningBackButton label="К выбору колоды" onClick={()=>setDeck(null)}/><h1>Моя колода</h1></header><PersonalWordReview minimal/></section>;
  return <DeckPicker onChoose={setDeck}/>;
}
function DeckPicker({onChoose}:{onChoose:(deck:string)=>void}){
  return <section className="deck-library" aria-label="Колоды карточек"><h1>Карточки</h1><div className="deck-library__grid">
    <button type="button" onClick={()=>onChoose("verbs")} aria-label="Открыть колоду «1 000 глаголов»"><CatalogThumbnail id="topic:vocabulary-verbs"/><strong>1 000 глаголов</strong><small>Повторение глаголов</small></button>
    <button type="button" onClick={()=>onChoose("words")} aria-label={`Открыть колоду «${basicWordCards.length} базовых слов»`}><CatalogThumbnail id="browse:essentials"/><strong>{basicWordCards.length} базовых слов</strong><small>Слова на каждый день</small></button>
    <button type="button" onClick={()=>onChoose("school")} aria-label="Открыть колоду «Действия на уроке»"><CatalogThumbnail id="topic:school"/><strong>Действия на уроке</strong><small>Читать, писать, слушать</small></button>
    <button type="button" onClick={()=>onChoose("personal")} aria-label="Открыть мою колоду"><CatalogThumbnail id="foundation:hello"/><strong>Моя колода</strong><small>Собрана из занятий</small></button>
  </div></section>;
}

function ReviewCards({ onBack }: { onBack: () => void }) {
  const cardButton = useRef<HTMLButtonElement>(null);
  const { card: currentCard, progress, flipped, status, sessionCount, stats, rate, retry, flip, refreshError, refreshing, refresh } = useReviewSession();
  const loading = status === "loading";
  const ready = status === "ready";
  const canFlip = ready || status === "load-error";
  const { due: dueCount, seen: seenCount } = stats;

  useEffect(() => {
    // A confirmed review reveals a new word; keep keyboard review in the card.
    if (sessionCount > 0) cardButton.current?.focus();
  }, [sessionCount]);

  if (!currentCard) return <p role="status">В колоде пока нет карточек.</p>;

  return (
    <section className="cards-workspace simple-word-deck" id="cards" data-lesson-surface="cards" aria-label="Карточки для запоминания глаголов">
      <header className="word-deck-heading"><LearningBackButton label="К выбору колоды" onClick={onBack}/><h1>1 000 глаголов</h1><small>{dueCount} к повторению</small></header>
      <div className="deck-progress" role="progressbar" aria-label="Изучено глаголов" aria-valuemin={0} aria-valuemax={verbCards.length} aria-valuenow={seenCount}>
        <span style={{ width: `${seenCount / verbCards.length * 100}%` }} />
      </div>

      <div className="study-area">
        <div className="review-status">
          {refreshError && <Feedback tone="error" action={{ label: "Повторить обновление", onClick: refresh, pending: refreshing }}>Не удалось обновить прогресс. Текущая карточка сохранена на экране.</Feedback>}
          {status === "saving" && <Feedback tone="status">Сохраняем оценку…</Feedback>}
          {status === "load-error" && <Feedback tone="error" action={{ label: "Загрузить ещё раз", onClick: retry }}>Не удалось загрузить прогресс. Проверьте подключение и вход в аккаунт.</Feedback>}
          {status === "save-error" && <Feedback tone="error" action={{ label: "Повторить сохранение", onClick: retry }}>Оценка не подтверждена сервером. Повторите сохранение, прежде чем продолжить.</Feedback>}
        </div>
        <div className="study-meta">
          <span>За подход: {sessionCount}</span>
          <span>№ {currentCard.rank} по частоте</span>
        </div>

        <DeckStudyCard front={currentCard.pt} back={currentCard.ru} flipped={flipped} onFlip={flip} disabled={!canFlip} busy={loading||status==="saving"} buttonRef={cardButton}/>
        <div className={`rating-panel ${flipped ? "visible" : ""}`} aria-hidden={!flipped}>
          <p>Насколько хорошо вспомнилось?</p>
          <div className="rating-buttons">
            {gradeLabels.map((item) => (
              <button type="button" key={item.grade} data-grade={item.grade} className={item.className} disabled={!flipped || !ready} onClick={() => rate(item.grade)}>
                <strong>{item.label}</strong>
                <span>{intervalLabel(nextInterval(progress[currentCard.id], item.grade, hasLowerPresentationPriority(currentCard)))}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
