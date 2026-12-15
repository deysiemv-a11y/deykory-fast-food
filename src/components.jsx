import React from 'react';

export function BrandLogo({ className = 'w-12 h-12' }) {
  return (
    <img
      src="/logo-deykory.svg"
      alt="Logo Oficial Deykory Fast Food"
      className={`${className} object-contain select-none`}
    />
  );
}

export function MascotIllustration({ type }) {
  const configs = {
    pollo: {
      bg: 'from-amber-500/20 to-red-600/20',
      badge: 'CRUJIENTE',
      svg: (
        <svg viewBox="0 0 120 120" className="w-20 h-20">
          <circle cx="60" cy="62" r="42" fill="#2A2421" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Destellos */}
          <path d="M22 26L25 32L31 35L25 38L22 44L19 38L13 35L19 32Z" fill="#F59E0B" />
          <path d="M98 22L100 26L104 28L100 30L98 34L96 30L92 28L96 26Z" fill="#FFF8EE" />
          {/* Gorra urbana */}
          <path d="M36 42C36 28 84 28 84 42H36Z" fill="#E11D2E" />
          <rect x="64" y="38" width="28" height="5" rx="2.5" fill="#B91523" />
          {/* Pan superior */}
          <path d="M32 56C32 42 88 42 88 56H32Z" fill="#F59E0B" />
          {/* Ojitos mascota */}
          <circle cx="49" cy="50" r="3.5" fill="#111111" />
          <circle cx="71" cy="50" r="3.5" fill="#111111" />
          <circle cx="50" cy="49" r="1.2" fill="#FFFFFF" />
          <circle cx="72" cy="49" r="1.2" fill="#FFFFFF" />
          {/* Filete de pollo dorado */}
          <rect x="28" y="59" width="64" height="14" rx="7" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          {/* Lechuga */}
          <path d="M30 75C37 71 44 79 51 75C58 71 65 79 72 75C79 71 86 79 90 75" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
          {/* Pan inferior */}
          <path d="M34 80H86C86 88 79 92 60 92C41 92 34 88 34 80Z" fill="#D97706" />
        </svg>
      ),
    },
    carne: {
      bg: 'from-red-600/25 to-amber-500/15',
      badge: 'CLÁSICA',
      svg: (
        <svg viewBox="0 0 120 120" className="w-20 h-20">
          <circle cx="60" cy="62" r="42" fill="#2A2421" stroke="#E11D2E" strokeWidth="2.5" />
          <path d="M24 24L27 30L33 33L27 36L24 42L21 36L15 33L21 30Z" fill="#F59E0B" />
          {/* Lentes urbanos */}
          <path d="M32 54C32 40 88 40 88 54H32Z" fill="#F59E0B" />
          <rect x="40" y="45" width="16" height="8" rx="2" fill="#111111" />
          <rect x="64" y="45" width="16" height="8" rx="2" fill="#111111" />
          <line x1="56" y1="48" x2="64" y2="48" stroke="#111111" strokeWidth="2.5" />
          {/* Queso + Carne */}
          <polygon points="32,57 88,57 76,66 60,60 44,66" fill="#FACC15" />
          <rect x="28" y="62" width="64" height="13" rx="6.5" fill="#5C2D16" />
          <path d="M34 78H86C86 86 79 91 60 91C41 91 34 86 34 78Z" fill="#D97706" />
        </svg>
      ),
    },
    huevo: {
      bg: 'from-yellow-400/20 to-red-500/20',
      badge: 'POWER',
      svg: (
        <svg viewBox="0 0 120 120" className="w-20 h-20">
          <circle cx="60" cy="62" r="42" fill="#2A2421" stroke="#FACC15" strokeWidth="2.5" />
          <path d="M95 24L98 30L104 33L98 36L95 42L92 36L86 33L92 30Z" fill="#FACC15" />
          <path d="M32 53C32 39 88 39 88 53H32Z" fill="#F59E0B" />
          <circle cx="50" cy="47" r="3" fill="#111111" />
          <circle cx="70" cy="47" r="3" fill="#111111" />
          {/* Huevo frito */}
          <path d="M27 60C27 54 93 54 93 60C93 65 82 67 60 67C38 67 27 65 27 60Z" fill="#FFF8EE" />
          <circle cx="60" cy="59" r="7" fill="#F59E0B" />
          {/* Carne */}
          <rect x="30" y="67" width="60" height="11" rx="5.5" fill="#5C2D16" />
          <path d="M34 80H86C86 88 79 92 60 92C41 92 34 88 34 80Z" fill="#D97706" />
        </svg>
      ),
    },
    hotdog: {
      bg: 'from-rose-500/20 to-amber-500/20',
      badge: 'DOBLE SABOR',
      svg: (
        <svg viewBox="0 0 120 120" className="w-20 h-20">
          <circle cx="60" cy="62" r="42" fill="#2A2421" stroke="#FB7185" strokeWidth="2.5" />
          <path d="M22 28L24 33L29 35L24 37L22 42L20 37L15 35L20 33Z" fill="#FFF8EE" />
          <path d="M32 52C32 38 88 38 88 52H32Z" fill="#F59E0B" />
          <circle cx="50" cy="46" r="3" fill="#111111" />
          <circle cx="70" cy="46" r="3" fill="#111111" />
          {/* Hot dog + Carne */}
          <rect x="26" y="55" width="68" height="10" rx="5" fill="#F43F5E" />
          <path d="M32 60Q42 56 52 60T72 60T88 60" stroke="#FACC15" strokeWidth="2.5" fill="none" />
          <rect x="30" y="67" width="60" height="11" rx="5.5" fill="#5C2D16" />
          <path d="M34 80H86C86 88 79 92 60 92C41 92 34 88 34 80Z" fill="#D97706" />
        </svg>
      ),
    },
    salchipapa: {
      bg: 'from-amber-400/25 to-red-600/20',
      badge: 'FAVORITA',
      svg: (
        <svg viewBox="0 0 120 120" className="w-20 h-20">
          <circle cx="60" cy="62" r="42" fill="#2A2421" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M94 22L97 28L103 31L97 34L94 40L91 34L85 31L91 28Z" fill="#F59E0B" />
          {/* Papas fritas */}
          <rect x="38" y="32" width="7" height="32" rx="3" transform="rotate(-12 38 32)" fill="#FACC15" />
          <rect x="50" y="28" width="7" height="35" rx="3" fill="#FDE047" />
          <rect x="63" y="29" width="7" height="34" rx="3" transform="rotate(8 63 29)" fill="#FACC15" />
          <rect x="75" y="33" width="7" height="31" rx="3" transform="rotate(15 75 33)" fill="#F59E0B" />
          {/* Rodajas de hot dog */}
          <ellipse cx="46" cy="54" rx="7" ry="4.5" fill="#E11D2E" />
          <ellipse cx="73" cy="54" rx="7" ry="4.5" fill="#E11D2E" />
          {/* Cajita roja Deykory */}
          <polygon points="34,56 86,56 80,91 40,91" fill="#E11D2E" stroke="#FFF8EE" strokeWidth="1.5" />
          <circle cx="53" cy="71" r="2.8" fill="#FFF8EE" />
          <circle cx="67" cy="71" r="2.8" fill="#FFF8EE" />
          <path d="M55 77Q60 82 65 77" stroke="#FFF8EE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      ),
    },
  };

  const item = configs[type] || configs.carne;

  return (
    <div className={`relative flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br ${item.bg} border border-white/10 shrink-0`}>
      {item.svg}
      <span className="absolute -bottom-2 px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase rounded-full bg-[#111111] text-[#F59E0B] border border-[#F59E0B]/40">
        {item.badge}
      </span>
    </div>
  );
}
