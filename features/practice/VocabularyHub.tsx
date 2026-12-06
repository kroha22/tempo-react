"use client";
import { VocabularyStudy } from "./VocabularyStudy";
import styles from "./VocabularyHub.module.css";

export function VocabularyHub({ onOpenCards,initialChildMode=false,initialTopicId }: { onOpenCards: () => void;initialChildMode?:boolean;initialTopicId?:string|null;onOpenPlan?:()=>void;planLabel?:string }) {
  return (
    <main className={styles.shell} aria-label="Уроки">
      <header className={styles.header} data-ui-surface>
        <div>
          <h1>Темы и слова</h1>
        </div>
      </header>
      <VocabularyStudy initialChildMode={initialChildMode} initialTopicId={initialTopicId} onOpenCards={onOpenCards} />
    </main>
  );
}
