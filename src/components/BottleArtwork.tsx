type BottleArtworkProps = {
  className?: string;
};

export function BottleArtwork({ className = "" }: BottleArtworkProps) {
  return (
    <svg
      viewBox="0 0 260 380"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Deep-sea matured honey bottle artwork"
    >
      <defs>
        <linearGradient id="amberLiquid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D96B16" />
          <stop offset="55%" stopColor="#B84B0B" />
          <stop offset="88%" stopColor="#E88A1E" />
          <stop offset="100%" stopColor="#FFD06B" />
        </linearGradient>
        <linearGradient id="beeswaxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0CA4A" />
          <stop offset="55%" stopColor="#D7A72B" />
          <stop offset="100%" stopColor="#A67E1E" />
        </linearGradient>
        <linearGradient id="glassRim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="22%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="80%" stopColor="rgba(255,255,255,0.02)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
        </linearGradient>
      </defs>

      <path
        d="M58 192 L58 318 C58 336 80 344 130 344 C180 344 202 336 202 318 L202 192 Z"
        fill="url(#amberLiquid)"
        opacity="0.96"
      />
      <path
        d="M58 192 L58 318 C58 336 80 344 130 344 C180 344 202 336 202 318 L202 192 Z"
        fill="url(#glassRim)"
      />
      <path
        d="M98 62 C98 52 162 52 162 62 L166 84 C166 94 156 98 156 108 L156 126 C185 138 206 164 206 196 C188 204 158 202 130 202 C102 202 72 204 54 196 C54 164 75 138 104 126 L104 108 C104 98 94 94 94 84 Z"
        fill="url(#beeswaxGrad)"
      />

      <g stroke="#E6E1D3" strokeOpacity="0.45" strokeWidth="0.9" fill="none">
        <path d="M68 186 Q95 168 118 192 T174 176" />
        <path d="M84 158 Q118 144 142 178 T194 188" />
        <path d="M104 134 Q130 156 154 140" />
        <path d="M74 208 Q106 218 138 204" />
        <path d="M110 82 Q132 76 150 92" />
      </g>

      <ellipse cx="130" cy="346" rx="76" ry="8" fill="#E88A1E" opacity="0.28" />
    </svg>
  );
}
