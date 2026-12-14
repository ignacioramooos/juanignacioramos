import { useState } from "react";
import { ArrowLeft, Presentation } from "@/components/icons";
import { SlideDeck } from "@/components/deck/SlideDeck";
import { eventOrganizationDeck } from "@/data/decks/eventOrganization";
import { bdeStanislasDeck } from "@/data/decks/bdeStanislas";
import { cpcStanislasDeck } from "@/data/decks/cpcStanislas";

const decks = [cpcStanislasDeck, bdeStanislasDeck, eventOrganizationDeck];

export default function PrivateDecks({ isEs }: { isEs: boolean }) {
  const [activeDeck, setActiveDeck] = useState<string | null>(null);
  return (
    <>
      {!activeDeck ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {decks.map((deck) => (
            <button
              key={deck.slug}
              onClick={() => setActiveDeck(deck.slug)}
              className="group rounded-2xl border border-border bg-card p-6 text-left transition-colors hover:border-primary"
            >
              <span className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <Presentation size={14} />
                {deck.slides.length} {isEs ? "diapositivas" : "slides"}
              </span>
              <h2 className="mt-3 font-display text-xl font-bold">{deck.title}</h2>
              {deck.subtitle && <p className="mt-1 text-sm text-muted-foreground">{deck.subtitle}</p>}
              {deck.description && <p className="mt-3 text-sm text-muted-foreground">{deck.description}</p>}
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <button
            onClick={() => setActiveDeck(null)}
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={15} />
            {isEs ? "Todas las presentaciones" : "All presentations"}
          </button>
          <SlideDeck deck={decks.find((d) => d.slug === activeDeck)!} onExit={() => setActiveDeck(null)} />
        </div>
      )}
    </>
  );
}
