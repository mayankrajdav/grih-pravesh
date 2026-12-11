import React from "react";

export function ToranBanner() {
  const scallops = Array.from({ length: 12 });

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden pointer-events-none select-none"
      style={{
        background:
          "linear-gradient(to bottom, var(--maroon), var(--maroon-dark) 50%, transparent)",
      }}
    >
      <svg
        viewBox="0 0 1200 76"
        preserveAspectRatio="none"
        className="w-full h-11 sm:h-14 md:h-16 block"
      >
        <defs>
          <linearGradient id="toranGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#F9E79F" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1200" height="14" fill="var(--maroon)" />
        <rect x="0" y="14" width="1200" height="3.5" fill="url(#toranGold)" />

        {scallops.map((_, idx) => {
          const x = idx * 100;
          return (
            <g key={idx} transform={`translate(${x}, 17)`}>
              <path
                d="M0,0 Q50,36 100,0"
                fill="none"
                stroke="#E67E22"
                strokeWidth="5.5"
              />
              <path
                d="M0,0 Q50,36 100,0"
                fill="none"
                stroke="#F7DC6F"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              {/* Mango leaves */}
              <path
                d="M16,6 C12,18 16,28 21,31 C24,25 24,14 16,6 Z"
                fill="#2E6F40"
              />
              <path
                d="M84,6 C88,18 84,28 79,31 C76,25 76,14 84,6 Z"
                fill="#2E6F40"
              />
              {/* Marigold flower */}
              <circle cx="50" cy="22" r="9.5" fill="#E67E22" />
              <circle cx="50" cy="22" r="5.5" fill="#F39C12" />
              <circle cx="50" cy="22" r="2.2" fill="#7A1C1C" />
              {/* Gently swaying brass bell */}
              <g
                className="animate-bell-sway"
                style={{ animationDelay: `${(idx % 4) * 0.45}s` }}
              >
                <line
                  x1="50"
                  y1="31"
                  x2="50"
                  y2="42"
                  stroke="#D4AF37"
                  strokeWidth="1.7"
                />
                <path
                  d="M44.5,46 Q50,39 55.5,46 L56.5,51 L43.5,51 Z"
                  fill="#D4AF37"
                />
                <circle cx="50" cy="53" r="2.2" fill="#7A1C1C" />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function MandalaDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-10 flex items-center justify-center gap-4 my-10 sm:my-12 px-6 ${className}`}
    >
      <div className="h-[1px] flex-1 max-w-[200px] bg-gradient-to-r from-transparent via-[#D4AF37] to-[#7A1C1C]/65" />
      <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
        <svg
          width="56"
          height="56"
          viewBox="0 0 64 64"
          fill="none"
          className="animate-spin-slow absolute inset-0"
        >
          <circle
            cx="32"
            cy="32"
            r="29"
            stroke="#D4AF37"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path
              key={angle}
              d="M32 9 C36 17, 36 24, 32 30 C28 24, 28 17, 32 9 Z"
              fill="#E67E22"
              fillOpacity="0.22"
              stroke="#7A1C1C"
              strokeWidth="1"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
        </svg>
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none" className="relative z-10">
          <circle cx="16" cy="16" r="12" fill="#FFFDF7" stroke="#D4AF37" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="6" fill="#7A1C1C" />
          <circle cx="16" cy="16" r="2.6" fill="#F7DC6F" />
        </svg>
      </div>
      <div className="h-[1px] flex-1 max-w-[200px] bg-gradient-to-l from-transparent via-[#D4AF37] to-[#7A1C1C]/65" />
    </div>
  );
}

export function HeroMandalaWatermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] opacity-[0.07]"
    >
      <svg viewBox="0 0 400 400" fill="none" className="w-full h-full animate-spin-slow">
        <circle cx="200" cy="200" r="185" stroke="#7A1C1C" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="200" cy="200" r="150" stroke="#D4AF37" strokeWidth="2" />
        <circle cx="200" cy="200" r="110" stroke="#7A1C1C" strokeWidth="1.2" strokeDasharray="4 4" />
        {Array.from({ length: 16 }).map((_, idx) => (
          <path
            key={idx}
            d="M200 24 C216 68, 216 112, 200 156 C184 112, 184 68, 200 24 Z"
            stroke="#7A1C1C"
            strokeWidth="1.2"
            fill="#E67E22"
            fillOpacity="0.15"
            transform={`rotate(${idx * 22.5} 200 200)`}
          />
        ))}
      </svg>
    </div>
  );
}

export function HeroArchCrownTrim() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 44"
      preserveAspectRatio="none"
      className="w-full h-7 sm:h-9 block -mb-px"
    >
      <path
        d="M0,0 Q100,38 200,0 Q300,38 400,0 Q500,38 600,0 Q700,38 800,0 Q900,38 1000,0 Q1100,38 1200,0 L1200,44 L0,44 Z"
        fill="#FFFDF7"
      />
      <path
        d="M0,0 Q100,38 200,0 Q300,38 400,0 Q500,38 600,0 Q700,38 800,0 Q900,38 1000,0 Q1100,38 1200,0"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="4"
      />
    </svg>
  );
}

export function CornerFiligree({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      fill="none"
      className={`w-14 h-14 sm:w-20 sm:h-20 pointer-events-none select-none ${className}`}
    >
      <path
        d="M6 74 L6 16 Q6 6 16 6 L74 6"
        stroke="#D4AF37"
        strokeWidth="2"
      />
      <path
        d="M14 58 L14 20 Q14 14 20 14 L58 14"
        stroke="#D4AF37"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <path
        d="M12 12 C24 12, 30 18, 28 28 C18 30, 12 24, 12 12 Z"
        fill="#E67E22"
        fillOpacity="0.22"
        stroke="#D4AF37"
        strokeWidth="1.2"
      />
      <circle cx="16" cy="16" r="3" fill="#D4AF37" />
    </svg>
  );
}

export function SacredEmblemMotif() {
  return (
    <div
      aria-hidden="true"
      className="relative inline-flex items-center justify-center gap-4 sm:gap-6 my-1"
    >
      {/* Left ornamental gold filigree flourish */}
      <svg
        width="64"
        height="24"
        viewBox="0 0 64 24"
        fill="none"
        className="hidden xs:block sm:block opacity-85"
      >
        <path
          d="M2 12 Q18 12 28 6 Q38 1 46 8 Q52 13 60 12"
          stroke="#F7DC6F"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M14 12 Q24 18 36 15 Q44 13 52 16"
          stroke="#D4AF37"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="60" cy="12" r="2.2" fill="#F7DC6F" />
        <circle cx="8" cy="12" r="1.5" fill="#D4AF37" />
      </svg>

      {/* Embossed Gold Lotus & Sacred Om Medallion */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
        {/* Soft golden halo */}
        <div className="absolute inset-2 rounded-full bg-[#F7DC6F]/15 blur-md" />

        {/* Rotating outer dotted ring */}
        <svg
          viewBox="0 0 100 100"
          fill="none"
          className="animate-spin-slow w-full h-full absolute inset-0"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="#D4AF37"
            strokeWidth="1"
            strokeDasharray="2.5 3.5"
          />
          <circle
            cx="50"
            cy="50"
            r="39"
            stroke="#F7DC6F"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          {Array.from({ length: 12 }).map((_, idx) => (
            <path
              key={idx}
              d="M50 8 C53.5 16, 53.5 22, 50 28 C46.5 22, 46.5 16, 50 8 Z"
              fill="#F7DC6F"
              fillOpacity="0.16"
              stroke="#F7DC6F"
              strokeWidth="0.9"
              transform={`rotate(${idx * 30} 50 50)`}
            />
          ))}
        </svg>

        {/* Inner gold medallion with sacred Om */}
        <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-[#FFFDF7]/15 to-[#000000]/20 backdrop-blur-xs border border-[#F7DC6F]/85 shadow-[0_0_24px_rgba(247,220,111,0.35)] flex items-center justify-center">
          <span className="font-devanagari text-2xl sm:text-3xl font-bold text-[#F7DC6F] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] leading-none">
            ॐ
          </span>
        </div>
      </div>

      {/* Right ornamental gold filigree flourish */}
      <svg
        width="64"
        height="24"
        viewBox="0 0 64 24"
        fill="none"
        className="hidden xs:block sm:block opacity-85 -scale-x-100"
      >
        <path
          d="M2 12 Q18 12 28 6 Q38 1 46 8 Q52 13 60 12"
          stroke="#F7DC6F"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M14 12 Q24 18 36 15 Q44 13 52 16"
          stroke="#D4AF37"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="60" cy="12" r="2.2" fill="#F7DC6F" />
        <circle cx="8" cy="12" r="1.5" fill="#D4AF37" />
      </svg>
    </div>
  );
}

export function KalashDiyaMotif() {
  return (
    <div
      aria-hidden="true"
      className="relative inline-flex items-center justify-center gap-5 px-6 py-2 rounded-full bg-gradient-to-r from-transparent via-[#E67E22]/8 to-transparent"
    >
      {/* Left Diya */}
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path
          className="animate-diya"
          d="M20 5 C23.5 10.5, 25.5 14, 20 19 C14.5 14, 16.5 10.5, 20 5 Z"
          fill="#E67E22"
        />
        <path
          className="animate-diya"
          d="M20 9.5 C21.8 12.8, 22.6 15, 20 18 C17.4 15, 18.2 12.8, 20 9.5 Z"
          fill="#F9E79F"
        />
        <path
          d="M8 22 C8 29, 13 33, 20 33 C27 33, 32 29, 32 22 L27 24 L13 24 Z"
          fill="#7A1C1C"
          stroke="#D4AF37"
          strokeWidth="1.4"
        />
      </svg>

      {/* Sacred Kalash */}
      <svg width="52" height="52" viewBox="0 0 56 56" fill="none" className="animate-float-gentle">
        <path d="M28 18 C21 12, 16 14, 15 20 C20 22, 24 21, 28 18 Z" fill="#2E6F40" />
        <path d="M28 18 C35 12, 40 14, 41 20 C36 22, 32 21, 28 18 Z" fill="#2E6F40" />
        <circle cx="28" cy="14" r="6.5" fill="#8B4513" stroke="#D4AF37" strokeWidth="1.2" />
        <path
          d="M20 22 L36 22 L34 26 C40 30, 41 42, 34 47 L22 47 C15 42, 16 30, 22 26 Z"
          fill="#E67E22"
          stroke="#7A1C1C"
          strokeWidth="1.5"
        />
        <rect x="19" y="20" width="18" height="3.5" rx="1.5" fill="#D4AF37" />
        <circle cx="28" cy="36" r="3.2" fill="#FFFDF7" stroke="#7A1C1C" strokeWidth="1.2" />
        <circle cx="28" cy="36" r="1.3" fill="#7A1C1C" />
      </svg>

      {/* Right Diya */}
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
        <path
          className="animate-diya"
          d="M20 5 C23.5 10.5, 25.5 14, 20 19 C14.5 14, 16.5 10.5, 20 5 Z"
          fill="#E67E22"
        />
        <path
          className="animate-diya"
          d="M20 9.5 C21.8 12.8, 22.6 15, 20 18 C17.4 15, 18.2 12.8, 20 9.5 Z"
          fill="#F9E79F"
        />
        <path
          d="M8 22 C8 29, 13 33, 20 33 C27 33, 32 29, 32 22 L27 24 L13 24 Z"
          fill="#7A1C1C"
          stroke="#D4AF37"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}
