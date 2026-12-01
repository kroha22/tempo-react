import Flashcards from "@/features/cards/components/Flashcards";
import { AppShell } from "@/features/app-shell/AppShell";
import { CardsQueryBoundary } from "@/features/cards/query/CardsQueryBoundary";

export default async function CardsPage({searchParams}:{searchParams?:Promise<{view?:string}>}={}) {
  const view=(await searchParams)?.view;
  return (
    <AppShell current="cards">
      <CardsQueryBoundary>
        <Flashcards view={view}/>
      </CardsQueryBoundary>
    </AppShell>
  );
}
