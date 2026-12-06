import {SpeechHelpButton} from "../cards/components/SpeechHelpButton";
import Link from "next/link";
import "../../shared/ui/tempo-appearance.css";
import {learningAreas} from "../learning/navigation";
import {Suspense} from "react";
import {NativeSourceReturn} from "../learning/components/NativeSourceReturn";
import "../../shared/ui/learning-navigation.css";

type AppShellProps = {
  current: "learning" | "words" | "cards";
  children: React.ReactNode;
};

const areas = learningAreas;

export function AppShell({ current, children }: AppShellProps) {
  return (
    <div className="tempo-shell tempo-appearance">
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <header className="tempo-shell__header">
        <Link className="tempo-shell__brand" href="/learning" aria-label="Tempo — на главную обучения">
          <span aria-hidden="true">T</span>
          <b>TEMPO</b>
        </Link>
        <nav className="tempo-shell__nav" aria-label="Основные разделы">
          {areas.map((area) => (
            <Link
              key={area.id}
              href={area.href}
              aria-current={(current==="learning"||current==="words"?"lessons":current) === area.id ? "page" : undefined}
            >
              {area.label}
            </Link>
          ))}
          <SpeechHelpButton/>
        </nav>
      </header>
      <main className="tempo-shell__main" id="main-content" tabIndex={-1}><Suspense fallback={null}><NativeSourceReturn/></Suspense>{children}</main>
    </div>
  );
}
