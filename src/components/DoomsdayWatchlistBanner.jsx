import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function DoomsdayWatchlistBanner({ compact = false }) {
  const navigate = useNavigate();

  const handleOpenGuide = () => {
    navigate("/before-doomsday");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleOpenGuide}
      className={
        compact
          ? "w-full block text-left border-[2.5px] border-[#0d1210] shadow-[4px_4px_0_#0d1210] px-3.5 py-2.5 sm:px-4 sm:py-3 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0d1210] active:translate-y-0 relative overflow-hidden"
          : "w-full max-w-[1140px] mx-auto block text-left border-[3px] border-[#0d1210] shadow-[5px_5px_0_#0d1210] px-4 py-3.5 sm:px-6 sm:py-4 cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0_#0d1210] active:translate-y-0 relative overflow-hidden"
      }
      style={{
        background:
          "radial-gradient(120% 100% at 15% 50%, #147c30 0%, #10732A 55%, #084017 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: "radial-gradient(#f2c14e 1.5px, transparent 1.7px)",
          backgroundSize: "12px 12px",
        }}
      />
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex flex-col gap-0.5">
          <span
            className={`inline-block w-fit font-oswald font-bold tracking-[0.18em] uppercase bg-[#f2c14e] text-[#0d1210] border-2 border-[#0d1210] ${
              compact ? "text-[9px] px-1.5 py-0.5 mb-0.5" : "text-[10px] sm:text-[11px] px-2 py-0.5 mb-0.5"
            }`}
          >
            DOOMSDAY PREP GUIDE
          </span>
          <h2
            className={`font-bangers tracking-wide text-[#f4ecd8] m-0 leading-none [text-shadow:2px_2px_0_#0d1210] ${
              compact ? "text-[18px] sm:text-[21px]" : "text-[22px] sm:text-[28px]"
            }`}
          >
            WHAT TO WATCH BEFORE{" "}
            <span className="text-[#36E58F]">AVENGERS: DOOMSDAY</span>
          </h2>
          <p
            className={`font-fredoka text-[#f4ecd8]/90 m-0 ${
              compact ? "text-[12px] sm:text-[13px]" : "text-[13px] sm:text-[14.5px]"
            }`}
          >
            {compact
              ? "15 essential MCU & X-Men titles before Dec 18, 2026."
              : "15 essential MCU & X-Men titles, characters, and why each one matters."}
          </p>
        </div>
        <span
          className={`mcv-btn shrink-0 inline-flex items-center gap-1 bg-[#f2c14e] text-[#0d1210] ${
            compact ? "text-[12px] sm:text-[13px] py-1 px-2.5" : "text-[14px] sm:text-[15px] py-1.5 px-3.5"
          }`}
        >
          {compact ? "VIEW LIST" : "OPEN WATCHLIST"}
          <ChevronRight size={compact ? 14 : 17} strokeWidth={2.8} />
        </span>
      </div>
    </button>
  );
}
