import React from 'react';

export type PipMood =
  | 'seed'
  | 'sprouting'
  | 'young'
  | 'happy'
  | 'blooming'
  | 'wilted'
  | 'thinking';

interface PipProps {
  mood?: PipMood;
  className?: string;
  showWaterEffect?: boolean;
  showSunEffect?: boolean;
  showAirEffect?: boolean;
  showSoilLabel?: boolean;
}

export const PipCharacter: React.FC<PipProps> = ({
  mood = 'happy',
  className = 'w-52 h-52',
  showWaterEffect = false,
  showSunEffect = false,
  showAirEffect = false,
}) => {
  const isWilted = mood === 'wilted';
  const isBlooming = mood === 'blooming';
  const isSeed = mood === 'seed';
  const isSprouting = mood === 'sprouting';
  const isHappy = mood === 'happy' || mood === 'blooming';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Optional Sun Glow Effect */}
      {showSunEffect && (
        <div
          className="absolute -top-6 -right-4 pointer-events-none animate-float-slow"
          aria-hidden="true"
        >
          <svg viewBox="0 0 80 80" className="w-16 h-16">
            <circle cx="40" cy="40" r="18" fill="#FACC15" stroke="#EA580C" strokeWidth="2.5" />
            <g stroke="#F59E0B" strokeWidth="4" strokeLinecap="round">
              <line x1="40" y1="6" x2="40" y2="15" />
              <line x1="40" y1="65" x2="40" y2="74" />
              <line x1="6" y1="40" x2="15" y2="40" />
              <line x1="65" y1="40" x2="74" y2="40" />
              <line x1="16" y1="16" x2="22" y2="22" />
              <line x1="58" y1="58" x2="64" y2="64" />
              <line x1="64" y1="16" x2="58" y2="22" />
              <line x1="22" y1="58" x2="16" y2="64" />
            </g>
          </svg>
        </div>
      )}

      {/* Optional Water Droplets Effect */}
      {showWaterEffect && (
        <div className="absolute -top-4 inset-x-0 flex justify-center gap-4 pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 24 32" className="w-5 h-7 animate-fall-drop">
            <path
              d="M12 2 C12 2 22 14 22 20 C22 25.5 17.5 30 12 30 C6.5 30 2 25.5 2 20 C2 14 12 2 12 2 Z"
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="2"
            />
          </svg>
          <svg viewBox="0 0 24 32" className="w-4 h-6 animate-fall-drop" style={{ animationDelay: '0.35s' }}>
            <path
              d="M12 2 C12 2 22 14 22 20 C22 25.5 17.5 30 12 30 C6.5 30 2 25.5 2 20 C2 14 12 2 12 2 Z"
              fill="#7DD3FC"
              stroke="#0284C7"
              strokeWidth="2"
            />
          </svg>
        </div>
      )}

      {/* Optional Fresh Air Swirl Effect */}
      {showAirEffect && (
        <div className="absolute -left-6 top-6 pointer-events-none animate-float-slow" aria-hidden="true">
          <svg viewBox="0 0 70 50" className="w-16 h-12">
            <path
              d="M6 18 H44 C51 18 54 13 51 9 C48 5 42 7 42 12"
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M12 32 H54 C61 32 64 38 60 42 C56 46 50 43 50 38"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      <svg
        viewBox="0 0 240 240"
        className={`w-full h-full drop-shadow-md ${isHappy ? 'animate-plant-sway' : ''}`}
        role="img"
        aria-label={isWilted ? 'Wilted plant with dry leaves' : 'Pip the smiling little plant'}
      >
        {/* Terracotta Pot */}
        <path
          d="M68 160 L172 160 L158 220 C157 224 153 226 149 226 L91 226 C87 226 83 224 82 220 Z"
          fill={isWilted ? '#A87654' : '#EA7C47'}
          stroke="#7C2D12"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Pot Rim */}
        <rect
          x="58"
          y="144"
          width="124"
          height="22"
          rx="8"
          fill={isWilted ? '#BC8A68' : '#FB923C'}
          stroke="#7C2D12"
          strokeWidth="4"
        />
        {/* Rich Soil Mound */}
        <ellipse
          cx="120"
          cy="144"
          rx="52"
          ry="11"
          fill={isWilted ? '#785A40' : '#6D4C41'}
          stroke="#4E342E"
          strokeWidth="3"
        />

        {/* SEED STAGE */}
        {isSeed && (
          <g>
            <ellipse
              cx="120"
              cy="132"
              rx="16"
              ry="20"
              fill="#D97706"
              stroke="#78350F"
              strokeWidth="3.5"
            />
            <path d="M120 116 Q126 128 120 144" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="114" cy="130" r="2.5" fill="#451A03" />
            <circle cx="126" cy="130" r="2.5" fill="#451A03" />
            <path d="M116 137 Q120 141 124 137" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {/* SPROUTING STAGE */}
        {isSprouting && (
          <g>
            <path
              d="M120 144 Q118 118 120 100"
              fill="none"
              stroke="#16A34A"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M120 106 C100 92 84 98 88 112 C92 124 110 116 120 108 Z"
              fill="#4ADE80"
              stroke="#15803D"
              strokeWidth="3.5"
            />
            <path
              d="M120 106 C140 92 156 98 152 112 C148 124 130 116 120 108 Z"
              fill="#22C55E"
              stroke="#15803D"
              strokeWidth="3.5"
            />
            {/* Cute Sprout Face */}
            <circle cx="112" cy="176" r="4" fill="#451A03" />
            <circle cx="128" cy="176" r="4" fill="#451A03" />
            <path d="M114 185 Q120 191 126 185" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* WILTED PLANT */}
        {isWilted && (
          <g>
            <path
              d="M120 144 Q122 108 148 98"
              fill="none"
              stroke="#84754E"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Droopy Dry Leaves */}
            <path
              d="M132 112 C110 118 98 134 112 138 C122 140 130 124 132 112 Z"
              fill="#B49A5A"
              stroke="#715B2E"
              strokeWidth="3"
            />
            <path
              d="M144 100 C168 104 178 124 162 128 C150 130 144 114 144 100 Z"
              fill="#A1884A"
              stroke="#715B2E"
              strokeWidth="3"
            />
            {/* Droopy Flower Head */}
            <circle cx="152" cy="108" r="14" fill="#CA8A04" stroke="#713F12" strokeWidth="3" />
            {/* Sad Tired Face on Pot */}
            <path d="M100 184 Q106 180 112 184" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
            <path d="M128 184 Q134 180 140 184" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
            <path d="M111 198 Q120 191 129 198" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* YOUNG / HAPPY / BLOOMING PIP */}
        {!isSeed && !isSprouting && !isWilted && (
          <g>
            {/* Stem */}
            <path
              d="M120 144 Q116 105 120 68"
              fill="none"
              stroke="#16A34A"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Left Big Leaf */}
            <path
              d="M118 118 C82 96 62 110 70 130 C78 148 104 138 118 122 Z"
              fill="#4ADE80"
              stroke="#15803D"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M84 122 Q100 120 114 120" fill="none" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />

            {/* Right Big Leaf */}
            <path
              d="M122 108 C158 86 178 100 170 120 C162 138 136 128 122 112 Z"
              fill="#22C55E"
              stroke="#15803D"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M156 112 Q140 110 126 110" fill="none" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />

            {/* Extra Top Leaves if Blooming */}
            {isBlooming && (
              <>
                <path
                  d="M118 82 C94 64 78 72 84 86 C89 98 108 92 118 84 Z"
                  fill="#86EFAC"
                  stroke="#15803D"
                  strokeWidth="3"
                />
                <path
                  d="M122 82 C146 64 162 72 156 86 C151 98 132 92 122 84 Z"
                  fill="#4ADE80"
                  stroke="#15803D"
                  strokeWidth="3"
                />
              </>
            )}

            {/* Smiling Flower / Leaf Head */}
            {isBlooming ? (
              <g transform="translate(120, 56)">
                {/* Colorful Petals */}
                <circle cx="0" cy="-26" r="14" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
                <circle cx="24" cy="-8" r="14" fill="#FB7185" stroke="#BE185D" strokeWidth="3" />
                <circle cx="15" cy="20" r="14" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
                <circle cx="-15" cy="20" r="14" fill="#FB7185" stroke="#BE185D" strokeWidth="3" />
                <circle cx="-24" cy="-8" r="14" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
                {/* Flower Face */}
                <circle cx="0" cy="0" r="20" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
                <circle cx="-7" cy="-3" r="3" fill="#451A03" />
                <circle cx="7" cy="-3" r="3" fill="#451A03" />
                <circle cx="-11" cy="3" r="3.5" fill="#FCA5A5" opacity="0.8" />
                <circle cx="11" cy="3" r="3.5" fill="#FCA5A5" opacity="0.8" />
                <path d="M-7 5 Q0 13 7 5" fill="none" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round" />
              </g>
            ) : (
              <g transform="translate(120, 68)">
                {/* Cute Leaf Crown */}
                <path
                  d="M0 0 C-18 -26 0 -40 12 -22 C20 -10 10 0 0 0 Z"
                  fill="#4ADE80"
                  stroke="#15803D"
                  strokeWidth="3.5"
                />
                <path
                  d="M0 0 C-22 -14 -26 4 -12 8 C-2 10 0 2 0 0 Z"
                  fill="#86EFAC"
                  stroke="#15803D"
                  strokeWidth="3"
                />
              </g>
            )}

            {/* Friendly Smiling Face on the Pot */}
            <g>
              <circle cx="102" cy="184" r="5" fill="#451A03" />
              <circle cx="138" cy="184" r="5" fill="#451A03" />
              <circle cx="100.5" cy="182.5" r="1.8" fill="#FFFFFF" />
              <circle cx="136.5" cy="182.5" r="1.8" fill="#FFFFFF" />
              {/* Rosy Cheeks */}
              <ellipse cx="90" cy="192" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.85" />
              <ellipse cx="150" cy="192" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.85" />
              {mood === 'thinking' ? (
                <circle cx="120" cy="195" r="4.5" fill="#451A03" />
              ) : (
                <path
                  d="M108 193 Q120 205 132 193"
                  fill="none"
                  stroke="#451A03"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              )}
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

export type PictureKind =
  | 'water'
  | 'sunlight'
  | 'air'
  | 'soil'
  | 'seed'
  | 'toys'
  | 'shoes'
  | 'candy'
  | 'television';

export const PictureArt: React.FC<{ kind: PictureKind; className?: string }> = ({
  kind,
  className = 'w-24 h-24',
}) => {
  switch (kind) {
    case 'water':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Watering Can + Sparkle Drop */}
          <path
            d="M42 46 L82 46 L86 92 C86 96 82 98 78 98 L46 98 C42 98 38 96 38 92 Z"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M82 54 C98 54 102 78 85 84"
            fill="none"
            stroke="#0284C7"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d="M40 68 L18 52 L14 60 L38 78 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Cute Droplets */}
          <path
            d="M22 22 C22 22 30 32 30 37 C30 41.5 26.5 45 22 45 C17.5 45 14 41.5 14 37 C14 32 22 22 22 22 Z"
            fill="#7DD3FC"
            stroke="#0284C7"
            strokeWidth="3"
          />
          <circle cx="56" cy="70" r="3" fill="#0C4A6E" />
          <circle cx="70" cy="70" r="3" fill="#0C4A6E" />
          <path d="M58 78 Q63 83 68 78" fill="none" stroke="#0C4A6E" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'sunlight':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g stroke="#F59E0B" strokeWidth="6" strokeLinecap="round">
            <line x1="60" y1="10" x2="60" y2="24" />
            <line x1="60" y1="96" x2="60" y2="110" />
            <line x1="10" y1="60" x2="24" y2="60" />
            <line x1="96" y1="60" x2="110" y2="60" />
            <line x1="25" y1="25" x2="35" y2="35" />
            <line x1="85" y1="85" x2="95" y2="95" />
            <line x1="95" y1="25" x2="85" y2="35" />
            <line x1="35" y1="85" x2="25" y2="95" />
          </g>
          <circle cx="60" cy="60" r="28" fill="#FDE047" stroke="#EA580C" strokeWidth="4" />
          <circle cx="51" cy="56" r="3.2" fill="#7C2D12" />
          <circle cx="69" cy="56" r="3.2" fill="#7C2D12" />
          <ellipse cx="46" cy="63" rx="4" ry="2.5" fill="#FB923C" opacity="0.65" />
          <ellipse cx="74" cy="63" rx="4" ry="2.5" fill="#FB923C" opacity="0.65" />
          <path d="M53 66 Q60 73 67 66" fill="none" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'air':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Fluffy Cloud + Swirly Fresh Wind */}
          <path
            d="M28 54 C18 54 12 46 14 37 C16 29 24 25 32 27 C36 16 50 14 59 22 C67 16 80 22 79 34 C87 36 90 46 84 52 C81 54 76 54 72 54 Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M22 72 H82 C92 72 96 62 90 56 C85 52 78 55 78 61"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M16 88 H94 C104 88 108 98 101 103 C95 107 88 103 89 97"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Little Floating Leaves in Wind */}
          <path d="M98 30 C108 24 114 34 104 39 C100 41 96 35 98 30 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
        </svg>
      );

    case 'soil':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Rich Garden Soil Mound with tiny pebbles & sprout */}
          <path
            d="M14 94 C18 54 44 40 60 40 C76 40 102 54 106 94 Z"
            fill="#8D6E63"
            stroke="#4E342E"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M24 94 C30 68 48 56 60 56 C72 56 90 68 96 94 Z"
            fill="#6D4C41"
          />
          <circle cx="42" cy="76" r="4" fill="#4E342E" />
          <circle cx="76" cy="78" r="4.5" fill="#4E342E" />
          <circle cx="58" cy="84" r="3" fill="#4E342E" />
          <circle cx="66" cy="64" r="3" fill="#A1887F" />
          {/* Tiny Baby Leaf */}
          <path d="M60 40 L60 26" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M60 28 C48 20 42 26 46 34 C50 38 56 34 60 28 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <path d="M60 28 C72 20 78 26 74 34 C70 38 64 34 60 28 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
        </svg>
      );

    case 'seed':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse
            cx="60"
            cy="62"
            rx="24"
            ry="32"
            fill="#F59E0B"
            stroke="#78350F"
            strokeWidth="4"
          />
          <path d="M60 36 Q70 60 60 88" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="51" cy="58" r="3.5" fill="#451A03" />
          <circle cx="69" cy="58" r="3.5" fill="#451A03" />
          <path d="M53 69 Q60 76 67 69" fill="none" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'toys':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Colorful Toy Blocks & Ball */}
          <rect x="20" y="54" width="38" height="38" rx="6" fill="#F43F5E" stroke="#9F1239" strokeWidth="3.5" />
          <text x="39" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">A</text>
          <rect x="60" y="54" width="38" height="38" rx="6" fill="#3B82F6" stroke="#1E40AF" strokeWidth="3.5" />
          <text x="79" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">B</text>
          <rect x="40" y="18" width="38" height="38" rx="6" fill="#FACC15" stroke="#A16207" strokeWidth="3.5" />
          <text x="59" y="45" textAnchor="middle" fill="#713F12" fontSize="22" fontWeight="800">C</text>
        </svg>
      );

    case 'shoes':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Cute Cartoon Sneaker */}
          <path
            d="M20 76 L26 44 L48 44 L62 60 L92 64 C102 66 104 80 96 84 L20 84 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect x="18" y="80" width="82" height="12" rx="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="3.5" />
          <line x1="56" y1="54" x2="64" y2="50" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="63" y1="60" x2="71" y2="56" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="64" r="6" fill="#FFFFFF" />
        </svg>
      );

    case 'candy':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Swirl Lollipop */}
          <line x1="60" y1="68" x2="60" y2="108" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" />
          <circle cx="60" cy="46" r="28" fill="#EC4899" stroke="#9D174D" strokeWidth="4" />
          <path
            d="M60 46 m-18 0 a18 18 0 1 0 36 0 a12 12 0 1 0 -24 0 a6 6 0 1 0 12 0"
            fill="none"
            stroke="#FDE047"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'television':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Retro Cartoon TV */}
          <line x1="46" y1="20" x2="58" y2="36" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="76" y1="18" x2="64" y2="36" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="18" y="36" width="84" height="58" rx="12" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="4" />
          <rect x="26" y="45" width="54" height="40" rx="6" fill="#BAE6FD" stroke="#4C1D95" strokeWidth="3" />
          <circle cx="90" cy="54" r="4.5" fill="#FDE047" stroke="#4C1D95" strokeWidth="2.5" />
          <circle cx="90" cy="70" r="4.5" fill="#F472B6" stroke="#4C1D95" strokeWidth="2.5" />
          <line x1="36" y1="94" x2="32" y2="104" stroke="#4C1D95" strokeWidth="5" strokeLinecap="round" />
          <line x1="84" y1="94" x2="88" y2="104" stroke="#4C1D95" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
  }
};

export const GardenBackdrop: React.FC = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
    {/* Sunny Sky Gradient */}
    <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100" />

    {/* Smiling Sun Top-Left */}
    <div className="absolute -top-6 -left-6 sm:top-4 sm:left-8 opacity-90">
      <svg viewBox="0 0 120 120" className="w-28 h-28 sm:w-36 sm:h-36">
        <g className="animate-sun-spin" style={{ transformOrigin: '60px 60px' }}>
          <g stroke="#FBBF24" strokeWidth="5" strokeLinecap="round">
            <line x1="60" y1="6" x2="60" y2="20" />
            <line x1="60" y1="100" x2="60" y2="114" />
            <line x1="6" y1="60" x2="20" y2="60" />
            <line x1="100" y1="60" x2="114" y2="60" />
            <line x1="22" y1="22" x2="32" y2="32" />
            <line x1="88" y1="88" x2="98" y2="98" />
            <line x1="98" y1="22" x2="88" y2="32" />
            <line x1="32" y1="88" x2="22" y2="98" />
          </g>
        </g>
        <circle cx="60" cy="60" r="28" fill="#FDE047" stroke="#F59E0B" strokeWidth="3.5" />
      </svg>
    </div>

    {/* Drifting Clouds */}
    <div className="absolute top-10 left-[22%] animate-drift-cloud opacity-85 hidden sm:block">
      <svg viewBox="0 0 140 70" className="w-32 h-16">
        <path
          d="M28 56 C14 56 8 44 14 34 C18 26 28 24 36 28 C42 14 62 10 74 20 C84 12 104 20 102 34 C114 36 118 50 108 56 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
    <div
      className="absolute top-16 right-[16%] animate-drift-cloud opacity-80 hidden md:block"
      style={{ animationDelay: '2.5s' }}
    >
      <svg viewBox="0 0 140 70" className="w-36 h-18">
        <path
          d="M28 56 C14 56 8 44 14 34 C18 26 28 24 36 28 C42 14 62 10 74 20 C84 12 104 20 102 34 C114 36 118 50 108 56 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>

    {/* Animated Butterflies */}
    <div className="absolute top-28 right-[10%] animate-butterfly hidden sm:block">
      <svg viewBox="0 0 60 50" className="w-12 h-10">
        <ellipse cx="20" cy="18" rx="14" ry="11" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
        <ellipse cx="40" cy="18" rx="14" ry="11" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
        <ellipse cx="22" cy="32" rx="10" ry="8" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2.5" />
        <ellipse cx="38" cy="32" rx="10" ry="8" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2.5" />
        <rect x="27" y="12" width="6" height="28" rx="3" fill="#451A03" />
      </svg>
    </div>
    <div
      className="absolute bottom-36 left-[6%] animate-butterfly hidden lg:block"
      style={{ animationDelay: '1.8s' }}
    >
      <svg viewBox="0 0 60 50" className="w-11 h-9">
        <ellipse cx="20" cy="18" rx="14" ry="11" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
        <ellipse cx="40" cy="18" rx="14" ry="11" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
        <ellipse cx="22" cy="32" rx="10" ry="8" fill="#FEF08A" stroke="#B45309" strokeWidth="2.5" />
        <ellipse cx="38" cy="32" rx="10" ry="8" fill="#FEF08A" stroke="#B45309" strokeWidth="2.5" />
        <rect x="27" y="12" width="6" height="28" rx="3" fill="#451A03" />
      </svg>
    </div>

    {/* Rolling Green Garden Hills & Wildflowers at Bottom */}
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-36 sm:h-48"
    >
      <path
        d="M0 120 Q360 30 720 110 T1440 90 L1440 260 L0 260 Z"
        fill="#86EFAC"
      />
      <path
        d="M0 150 Q420 90 880 155 T1440 130 L1440 260 L0 260 Z"
        fill="#4ADE80"
      />
      {/* Simple Decorative Garden Wildflowers */}
      <g transform="translate(110, 175)">
        <line x1="0" y1="0" x2="0" y2="30" stroke="#15803D" strokeWidth="4" />
        <circle cx="-8" cy="-4" r="6" fill="#FB7185" />
        <circle cx="8" cy="-4" r="6" fill="#FB7185" />
        <circle cx="0" cy="-12" r="6" fill="#FB7185" />
        <circle cx="0" cy="4" r="6" fill="#FB7185" />
        <circle cx="0" cy="-4" r="5" fill="#FDE047" />
      </g>
      <g transform="translate(1310, 165)">
        <line x1="0" y1="0" x2="0" y2="30" stroke="#15803D" strokeWidth="4" />
        <circle cx="-8" cy="-4" r="6" fill="#C084FC" />
        <circle cx="8" cy="-4" r="6" fill="#C084FC" />
        <circle cx="0" cy="-12" r="6" fill="#C084FC" />
        <circle cx="0" cy="4" r="6" fill="#C084FC" />
        <circle cx="0" cy="-4" r="5" fill="#FDE047" />
      </g>
    </svg>
  </div>
);

export const GoldenTrophyArt: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Golden Trophy">
    {/* Handles */}
    <path d="M32 30 C14 30 14 58 34 58" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
    <path d="M88 30 C106 30 106 58 86 58" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
    {/* Cup */}
    <path
      d="M32 22 L88 22 L82 60 C79 74 70 80 60 80 C50 80 41 74 38 60 Z"
      fill="#FACC15"
      stroke="#B45309"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Stem & Base */}
    <rect x="53" y="80" width="14" height="16" fill="#F59E0B" stroke="#B45309" strokeWidth="3.5" />
    <rect x="38" y="96" width="44" height="12" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
    {/* Star Emblem */}
    <polygon
      points="60,34 65,45 77,46 68,54 70,66 60,60 50,66 52,54 43,46 55,45"
      fill="#FEF9C3"
      stroke="#B45309"
      strokeWidth="2.5"
    />
  </svg>
);
