import React, { useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PHASES, TYPE_LABEL, T } from "../data/marvelData.js";
import { TitleCard } from "../components/TitleCard.jsx";
import { DoomsdayWatchlistBanner } from "../components/DoomsdayWatchlistBanner.jsx";

function RelatedCarousel({ phase, onOpen }) {
  const scrollRef = useRef(null);
  const items = T.filter((t) => t.phase === phase.id);

  const scroll = (dir) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const cards = container.querySelectorAll('.mcv-card');
      if (cards.length > 0) {
        let step = cards[0].offsetWidth + 40;
        if (cards.length > 1) {
          step = cards[1].offsetLeft - cards[0].offsetLeft;
        }
        container.scrollBy({ left: dir * step, behavior: "smooth" });
      } else {
        container.scrollBy({ left: dir * 240, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="mt-8 sm:mt-11 w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-[3px] border-[var(--ink)] pb-2 mb-3 sm:mb-4 gap-2">
        <div className="font-oswald font-bold text-[16px] sm:text-[20px] tracking-widest uppercase">
          RELATED DISPATCHES IN {phase.name.toUpperCase()} ({items.length} ISSUES)
        </div>
        <div className="flex gap-2 self-end sm:self-auto">
          <button
            onClick={() => scroll(-1)}
            className="mcv-btn px-2.5 py-0.5 sm:px-3 sm:py-1 text-[13px] sm:text-[14px] bg-[var(--paper)] text-[var(--ink)]"
            aria-label="Scroll left"
          >
            ◄
          </button>
          <button
            onClick={() => scroll(1)}
            className="mcv-btn px-2.5 py-0.5 sm:px-3 sm:py-1 text-[13px] sm:text-[14px] bg-[var(--paper)] text-[var(--ink)]"
            aria-label="Scroll right"
          >
            ►
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mcv-scrollrow snap-x snap-mandatory flex gap-4 sm:gap-6 overflow-x-auto py-2 sm:py-3 px-1.5 pb-5 sm:pb-7 w-full max-w-full relative scroll-smooth"
      >
        {items.map((item, idx) => (
          <React.Fragment key={item.id}>
            <TitleCard item={item} onOpen={onOpen} isGrid={false} />
            {idx < items.length - 1 && (
              <div
                aria-hidden
                className="shrink-0 w-[34px] self-center border-t-[3px] border-dashed border-[var(--ink)] opacity-50"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function ArticlePage({ onOpen }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const itemId = parseInt(id, 10);
  const item = T.find((t) => t.id === itemId) || T[0];
  const phase = PHASES.find((p) => p.id === item.phase) || PHASES[0];
  const isDoctorStrange =
    item.id === 15 ||
    item.id === 35 ||
    item.title === "Doctor Strange" ||
    item.image?.includes("Dr Strange") ||
    item.title?.toLowerCase().includes("strange") ||
    item.image?.toLowerCase().includes("strange");

  const handleBack = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenItem = (newItem) => {
    if (onOpen) onOpen(newItem);
    navigate(`/article/${newItem.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="w-full max-w-full py-4 px-3 sm:px-6 pb-16">
      <div className="w-full max-w-[1180px] mx-auto">
        {/* MASTHEAD */}
        <div className="border-t-[4px] sm:border-t-[6px] border-b-[3px] border-[var(--ink)] py-3 sm:py-4 pb-3 mb-5 w-full">
          <div className="flex flex-col md:flex-row items-center justify-center relative gap-3 sm:gap-5">
            <div
              className="static md:absolute md:left-0 shrink-0 w-[64px] h-[64px] sm:w-[86px] sm:h-[86px] rounded-full border-[3px] border-[var(--ink)] text-[var(--paper)] flex flex-col items-center justify-center font-bangers leading-none -rotate-[8deg] shadow-[3px_3px_0_var(--ink)] mb-1 md:mb-0"
              style={{ background: phase.color }}
            >
              <span className="text-[11px] sm:text-[14px] tracking-wider">PHASE</span>
              <span className="text-[24px] sm:text-[34px]">0{item.phase}</span>
            </div>
            <div className="text-center mx-auto">
              <h1 className="font-bangers text-[clamp(28px,7vw,82px)] tracking-widest text-[var(--ink)] m-0 leading-none [text-shadow:2px_2px_0_var(--yellow)] sm:[text-shadow:2.5px_2.5px_0_var(--yellow)]">
                THE MULTIVERSE HERALD
              </h1>
              <div
                className="font-oswald text-[10px] sm:text-[12px] tracking-[2px] sm:tracking-[4px] uppercase mt-1 sm:mt-1.5 font-semibold"
                style={{ color: phase.dark }}
              >
                Sacred Timeline Dispatch · Est. Phase One
              </div>
            </div>
          </div>
        </div>

        {/* KICKER & HEADLINE - CENTERED */}
        <div className="flex items-center justify-center gap-2 sm:gap-3.5 flex-wrap my-4 sm:my-6 mb-3.5 text-center">
          <span
            className="inline-block font-oswald font-bold text-[11px] sm:text-[12px] tracking-widest uppercase text-[var(--paper)] py-1 px-2.5 sm:py-1.25 sm:px-3.5 -skew-x-[8deg]"
            style={{ background: phase.color }}
          >
            <span className="inline-block skew-x-[8deg]">
              {TYPE_LABEL[item.type]} Desk · {item.title}
            </span>
          </span>
          <span
            className="font-oswald font-semibold text-[11px] sm:text-[12px] tracking-widest uppercase border-l-[2px] sm:border-l-[3px] border-[var(--ink)] pl-2.5 sm:pl-3"
            style={{ color: phase.dark }}
          >
            {item.date} Edition
          </span>
        </div>

        <h1 className="font-bangers text-[clamp(24px,5.5vw,62px)] leading-tight tracking-wide my-0 mb-4 text-[var(--ink)] text-center px-1">
          {item.title.toUpperCase()}: <span className="text-[var(--paper)] bg-[var(--ink)] px-2 sm:px-2.5">{item.blurb.toUpperCase()}</span>
        </h1>

        <div className="font-oswald text-[11px] sm:text-[13px] tracking-widest uppercase text-[#4a3b2c] border-y-2 border-[var(--ink)] py-1.5 sm:py-2 mb-6 sm:mb-8 flex items-center justify-center flex-wrap gap-x-2.5 sm:gap-x-4.5 gap-y-1">
          <span>By <b style={{ color: phase.color }}>The Herald Fan Desk</b></span>
          <span>·</span>
          <span>5 min read</span>
          <span>·</span>
          <span>Filed under {phase.name}</span>
        </div>

        {/* HERO ROW */}
        <div className="grid grid-cols-1 md:grid-cols-[275px_1fr] gap-5 md:gap-6.5 mb-6 sm:mb-7.5 items-start">
          <div className="w-[275px] max-w-full mx-auto md:max-w-none">
            <div className="relative border-3 sm:border-4 border-[var(--ink)] shadow-[5px_5px_0_var(--ink)] sm:shadow-[7px_7px_0_var(--ink)] -rotate-[2deg] bg-[var(--ink)] overflow-hidden">
              <div
                className="w-full aspect-[2/3] relative overflow-hidden bg-[var(--ink)]"
                style={{ background: `linear-gradient(135deg, ${phase.color}, ${phase.dark})` }}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover object-top block z-10 transform-gpu scale-[1.08]"
                  />
                ) : (
                  <div className="font-bangers absolute inset-0 flex items-center justify-center text-[var(--yellow)] text-[22px] p-5 text-center">
                    {item.title}
                  </div>
                )}
              </div>
              <div className="bg-[var(--yellow)] border-t-3 sm:border-t-4 border-[var(--ink)] font-oswald font-semibold text-[10px] sm:text-[11px] tracking-widest uppercase text-center text-[var(--ink)] py-1.5 px-1">
                FIG. 1 — OFFICIAL {item.type.toUpperCase()} CHRONICLE
              </div>
            </div>
          </div>

          {/* Lead Story */}
          <div className="font-fredoka text-[15px] sm:text-[17px] leading-relaxed text-black">
            <p className="mcv-dropcap mb-3.5">
              {item.blurb} As part of Marvel Cinematic Universe's {phase.name} ({phase.years}), {item.title} stands as a pivotal milestone in the sacred continuity.
            </p>
            <p className="m-0">
              {item.isLoki
                ? "After stealing the Tesseract during the events of Avengers: Endgame, Loki is captured by the Time Variance Authority — a bureaucracy policing the sacred timeline. Rather than being erased, Loki is recruited to help hunt a dangerous variant."
                : `Released on ${item.date}, ${item.title} expanded the continuity with unmatched spectacle, character dynamics, and lasting ramifications across the multiverse timeline.`}
            </p>
            {item.characters && (
              <div className="mt-5">
                <h2
                  className="font-bangers text-[20px] sm:text-[24px] tracking-wide my-0 mb-2"
                  style={{ color: phase.dark }}
                >
                  MAIN & NOTABLE CHARACTERS
                </h2>
                <p className="m-0 text-[14.5px] sm:text-[16px] leading-relaxed">
                  {item.characters}
                </p>
              </div>
            )}
            <div className="mt-5">
              <DoomsdayWatchlistBanner compact />
            </div>
          </div>
        </div>

        {/* ARTICLE BODY */}
        <article className="font-fredoka text-[15px] sm:text-[16.5px] leading-relaxed text-black mt-4 sm:mt-6">
          {item.synopsis && (
            <>
              <h2
                className="font-bangers text-[22px] sm:text-[28px] tracking-wide my-0 mt-6 sm:mt-8 mb-2 sm:mb-2.5"
                style={{ color: phase.dark }}
              >
                FILM SYNOPSIS
              </h2>
              <p className="mb-4">{item.synopsis}</p>
            </>
          )}

          <h2
            className="font-bangers text-[22px] sm:text-[28px] tracking-wide my-0 mt-6 sm:mt-8 mb-2 sm:mb-2.5"
            style={{ color: phase.dark }}
          >
            THE NEXUS IMPACT
          </h2>
          <p className="mb-4">
            From the foundational origins of Phase One to the cosmic fractures of Phase Six, every story entry adds another layer of depth to the sacred continuity. {item.title} brought key character moments that resonate throughout subsequent releases.
          </p>

          {/* BURST QUOTE CALLOUT */}
          <blockquote
            className="relative my-6 sm:my-7.5 py-4 px-4 sm:py-5.5 sm:px-6 text-[var(--paper)] border-[3px] border-[var(--ink)] shadow-[4px_4px_0_var(--ink)] sm:shadow-[6px_6px_0_var(--ink)] rotate-0 sm:rotate-[1deg] font-oswald font-semibold text-[16px] sm:text-[19px] tracking-wide"
            style={{ background: phase.color }}
          >
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-7 h-7 sm:w-9 sm:h-9 bg-[var(--yellow)] border-[2.5px] sm:border-[3px] border-[var(--ink)] rounded-full flex items-center justify-center text-[var(--ink)] text-[13px] sm:text-[16px] -rotate-[15deg]">
              ★
            </div>
            "{item.blurb}" — ARCHIVAL RECORD #{item.id}
          </blockquote>

          <h2
            className="font-bangers text-[22px] sm:text-[28px] tracking-wide my-0 mt-6 sm:mt-8 mb-2 sm:mb-2.5"
            style={{ color: phase.dark }}
          >
            TIMELINE CONTINUITY NOTES
          </h2>
          <p className="m-0">
            Positioned in {phase.name} ({phase.tag}), this release connects directly with the overarching saga narrative. Explore adjacent titles in Phase {item.phase} to follow the complete viewing order.
          </p>

          {item.endCredits && (
            <section className="mt-6 sm:mt-8 border-[3px] border-[var(--ink)] bg-[var(--paper-2)] p-4 sm:p-5 shadow-[4px_4px_0_var(--ink)] sm:shadow-[6px_6px_0_var(--ink)]">
              <div className="flex items-center gap-2.5 flex-wrap mb-2">
                <span
                  className="font-oswald font-bold text-[11px] sm:text-[12px] tracking-widest uppercase text-[var(--paper)] px-2.5 py-0.5 border-2 border-[var(--ink)]"
                  style={{ background: phase.color }}
                >
                  POST-CREDITS DISPATCH
                </span>
                <h2
                  className="font-bangers text-[22px] sm:text-[26px] tracking-wide m-0"
                  style={{ color: phase.dark }}
                >
                  END-CREDITS SCENE
                </h2>
              </div>
              <p className="m-0">{item.endCredits}</p>
            </section>
          )}
        </article>

        {/* CTA BUTTON */}
        <div className="my-6 mb-7.5 flex justify-start">
          <button
            onClick={handleBack}
            className="mcv-btn inline-flex items-center gap-1.5 text-[14px] sm:text-[15px] text-[var(--paper)] -rotate-[2deg]"
            style={{ background: phase.color }}
          >
            RETURN TO TIMELINE CHRONICLE ➔
          </button>
        </div>

        {/* RELATED DISPATCHES CAROUSEL */}
        <RelatedCarousel phase={phase} onOpen={handleOpenItem} />
      </div>
    </main>
  );
}
