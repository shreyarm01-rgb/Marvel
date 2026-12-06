import { useNavigate } from "react-router-dom";
import { ArrowLeft, Film, Sparkles, Users } from "lucide-react";
import { DOOMSDAY_WATCHLIST } from "../data/doomsdayWatchlist.js";

export function BeforeDoomsdayPage() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main
      className="w-full min-h-screen py-7 sm:py-11 px-3 sm:px-6 pb-16 relative overflow-hidden text-[var(--ink)]"
      style={{
        backgroundColor: "#0c4f20",
        backgroundImage:
          "radial-gradient(rgba(54,229,143,0.14) 1.4px, transparent 1.6px), radial-gradient(circle at 50% 0%, #147c30 0%, #0d5922 50%, #073313 100%)",
        backgroundSize: "14px 14px, 100% 100%",
      }}
    >
      <div className="w-full max-w-[1100px] mx-auto relative z-10">
        <div className="mb-5 flex items-center justify-between gap-3 flex-wrap">
          <button
            onClick={handleBack}
            className="mcv-btn inline-flex items-center gap-2 text-[14px] sm:text-[15px] bg-[#f2c14e] text-[#0d1210] py-1.5 px-3.5"
          >
            <ArrowLeft size={16} strokeWidth={2.8} />
            BACK TO TIMELINE
          </button>
          <span className="font-oswald font-bold text-[11px] sm:text-[12px] tracking-[0.22em] uppercase bg-[#084017] text-[#36E58F] border-2 border-[#0d1210] px-3 py-1 shadow-[3px_3px_0_#0d1210]">
            ROAD TO AVENGERS: DOOMSDAY · 15 ESSENTIAL TITLES
          </span>
        </div>

        {/* MASTHEAD */}
        <header className="bg-[#f4ecd8] border-[3px] sm:border-[4px] border-[#0d1210] shadow-[6px_6px_0_#0d1210] p-5 sm:p-8 mb-7 sm:mb-9 text-center relative overflow-hidden">
          <div
            className="h-2.5 w-full absolute top-0 left-0"
            style={{
              background: "repeating-linear-gradient(-45deg, #f2c14e 0 18px, #0d1210 18px 36px)",
            }}
          />
          <div className="font-oswald font-bold text-[11px] sm:text-[13px] tracking-[0.26em] uppercase text-[#10732A] mt-2">
            THE MULTIVERSE HERALD · SPECIAL DOOMSDAY BRIEFING
          </div>
          <h1 className="font-bangers text-[clamp(30px,6vw,64px)] leading-none tracking-wide text-[#0d1210] my-2 [text-shadow:2px_2px_0_#36E58F]">
            WHAT TO WATCH BEFORE <span className="text-[#10732A]">DOOMSDAY</span>
          </h1>
          <p className="font-fredoka text-[15px] sm:text-[18px] text-[#18130E] max-w-[740px] mx-auto m-0 leading-relaxed">
            A spoiler-free catch-up guide to the 15 films and series shaping{" "}
            <span className="italic font-semibold">Avengers: Doomsday</span>—based on trailers,
            credits scenes, and key multiverse threads.
          </p>
        </header>

        {/* WATCHLIST CARDS */}
        <div className="flex flex-col gap-5 sm:gap-6">
          {DOOMSDAY_WATCHLIST.map((entry) => (
            <article
              key={entry.id}
              className="bg-[#f4ecd8] border-[3px] border-[#0d1210] shadow-[5px_5px_0_#0d1210] p-4 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-3 flex-wrap border-b-[2.5px] border-[#0d1210] pb-3 mb-3.5">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-bangers text-[20px] sm:text-[24px] bg-[#10732A] text-[#f4ecd8] border-2 border-[#0d1210] px-2.5 py-0.5 shadow-[2px_2px_0_#0d1210] leading-none">
                    #{String(entry.id).padStart(2, "0")}
                  </span>
                  <h2 className="font-bangers text-[24px] sm:text-[32px] tracking-wide text-[#0d1210] m-0 leading-none">
                    {entry.title}
                  </h2>
                  <span className="font-oswald font-bold text-[12px] sm:text-[13px] tracking-widest uppercase bg-[#f2c14e] text-[#0d1210] border-2 border-[#0d1210] px-2 py-0.5">
                    {entry.year}
                  </span>
                </div>

                {entry.recommendedOnly && (
                  <span className="font-oswald font-bold text-[11px] tracking-wider uppercase bg-[#084017] text-[#36E58F] border-2 border-[#0d1210] px-2.5 py-0.5">
                    LIST RECOMMENDATION
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4 sm:gap-5 font-fredoka text-[15px] sm:text-[16px] leading-relaxed">
                <div>
                  <div className="flex items-center gap-1.5 font-oswald font-bold text-[12px] sm:text-[13px] tracking-widest uppercase text-[#10732A] mb-1">
                    <Film size={15} />
                    SYNOPSIS
                  </div>
                  <p className="m-0 text-[#18130E]">{entry.synopsis}</p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 font-oswald font-bold text-[12px] sm:text-[13px] tracking-widest uppercase text-[#10732A] mb-1">
                    <Users size={15} />
                    CHARACTERS
                  </div>
                  <p className="m-0 text-[#18130E]">{entry.characters}</p>
                </div>
              </div>

              <div className="mt-4 bg-[#dff2e3] border-[2.5px] border-[#0d1210] p-3 sm:p-3.5 shadow-[3px_3px_0_#0d1210]">
                <div className="flex items-center gap-1.5 font-oswald font-bold text-[12px] sm:text-[13px] tracking-widest uppercase text-[#0a4d1c] mb-1">
                  <Sparkles size={15} />
                  WHY WATCH IT BEFORE DOOMSDAY
                </div>
                <p className="font-fredoka font-medium text-[15px] sm:text-[16px] text-[#0d1210] m-0 leading-relaxed">
                  {entry.whyWatch}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={handleBack}
            className="mcv-btn inline-flex items-center gap-2 text-[15px] sm:text-[17px] bg-[#f2c14e] text-[#0d1210]"
          >
            <ArrowLeft size={18} strokeWidth={2.8} />
            RETURN TO TIMELINE CHRONICLE
          </button>
        </div>
      </div>
    </main>
  );
}
