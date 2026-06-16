export const HomeIcon3D = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a78bfa"/><stop offset="100%" stopColor="#7c3aed"/></linearGradient>
      <linearGradient id="hg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c4b5fd"/><stop offset="100%" stopColor="#8b5cf6"/></linearGradient>
      <linearGradient id="hg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fbbf24"/><stop offset="100%" stopColor="#d97706"/></linearGradient>
    </defs>
    <polygon points="16,3 29,14 3,14" fill="url(#hg1)"/>
    <polygon points="16,3 29,14 28,14 16,5" fill="rgba(255,255,255,0.25)"/>
    <rect x="5" y="13" width="22" height="16" rx="1" fill="url(#hg2)"/>
    <rect x="5" y="13" width="11" height="16" fill="rgba(255,255,255,0.08)"/>
    <rect x="13" y="19" width="6" height="10" rx="1" fill="url(#hg3)"/>
    <circle cx="19" cy="24" r="0.8" fill="#fef3c7"/>
  </svg>
);
export const StarIcon3D = ({ size = 28, filled = false }: { size?: number; filled?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="sg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fde68a"/><stop offset="50%" stopColor="#f59e0b"/><stop offset="100%" stopColor="#d97706"/></linearGradient>
      <linearGradient id="sg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="rgba(251,191,36,0.5)"/><stop offset="100%" stopColor="rgba(217,119,6,0.3)"/></linearGradient>
    </defs>
    <polygon points="16,2 19.5,11.5 30,12.5 22,19.5 24.5,30 16,25 7.5,30 10,19.5 2,12.5 12.5,11.5" fill={filled?"url(#sg1)":"url(#sg2)"} stroke={filled?"#f59e0b":"rgba(251,191,36,0.5)"} strokeWidth="0.5"/>
    {filled && <polygon points="16,2 19.5,11.5 16,11.5" fill="rgba(255,255,255,0.4)"/>}
    {filled && <ellipse cx="13" cy="12" rx="3" ry="2" fill="rgba(255,255,255,0.2)" transform="rotate(-20,13,12)"/>}
  </svg>
);
export const WalletIcon3D = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="wg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34d399"/><stop offset="100%" stopColor="#059669"/></linearGradient>
      <linearGradient id="wg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6ee7b7"/><stop offset="100%" stopColor="#34d399"/></linearGradient>
      <linearGradient id="wg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fde68a"/><stop offset="100%" stopColor="#f59e0b"/></linearGradient>
    </defs>
    <rect x="3" y="10" width="26" height="18" rx="3" fill="url(#wg1)"/>
    <rect x="3" y="10" width="26" height="6" rx="2" fill="url(#wg2)"/>
    <rect x="3" y="10" width="13" height="18" fill="rgba(255,255,255,0.08)"/>
    <rect x="19" y="17" width="10" height="7" rx="2" fill="rgba(0,0,0,0.2)"/>
    <circle cx="24" cy="20.5" r="2.5" fill="url(#wg3)"/>
    <circle cx="24" cy="20.5" r="1.5" fill="rgba(255,255,255,0.3)"/>
    <path d="M7 8 Q16 4 25 8" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);
export const HistoryIcon3D = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="clg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#93c5fd"/><stop offset="100%" stopColor="#3b82f6"/></linearGradient>
      <linearGradient id="clg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#bfdbfe"/><stop offset="100%" stopColor="#60a5fa"/></linearGradient>
    </defs>
    <circle cx="16" cy="16" r="13" fill="url(#clg2)"/>
    <circle cx="16" cy="16" r="11" fill="url(#clg1)"/>
    <circle cx="13" cy="10" rx="5" ry="3" fill="rgba(255,255,255,0.2)"/>
    <line x1="16" y1="16" x2="16" y2="8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <line x1="16" y1="16" x2="22" y2="16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="16" cy="16" r="1.5" fill="white"/>
  </svg>
);
export const UsersIcon3D = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="ug1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f9a8d4"/><stop offset="100%" stopColor="#ec4899"/></linearGradient>
      <linearGradient id="ug2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#c4b5fd"/><stop offset="100%" stopColor="#8b5cf6"/></linearGradient>
    </defs>
    <circle cx="22" cy="11" r="5" fill="url(#ug2)"/>
    <path d="M16 27 Q17 20 22 20 Q27 20 28 27" fill="url(#ug2)" opacity="0.8"/>
    <circle cx="11" cy="12" r="6" fill="url(#ug1)"/>
    <circle cx="9" cy="10" rx="3" ry="2" fill="rgba(255,255,255,0.25)"/>
    <path d="M3 28 Q4 20 11 20 Q18 20 19 28" fill="url(#ug1)"/>
  </svg>
);
export const ZapIcon3D = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="zg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fde68a"/><stop offset="40%" stopColor="#f59e0b"/><stop offset="100%" stopColor="#b45309"/></linearGradient>
    </defs>
    <polygon points="18,2 7,18 15,18 14,30 25,14 17,14" fill="url(#zg1)"/>
    <polygon points="18,2 14,10 17,10" fill="rgba(255,255,255,0.5)"/>
  </svg>
);
export const CreditCardIcon3D = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="ccg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#818cf8"/><stop offset="50%" stopColor="#6366f1"/><stop offset="100%" stopColor="#4f46e5"/></linearGradient>
    </defs>
    <rect x="2" y="7" width="28" height="18" rx="3" fill="url(#ccg1)"/>
    <rect x="2" y="13" width="28" height="5" fill="rgba(0,0,0,0.25)"/>
    <rect x="6" y="19" width="8" height="3" rx="1" fill="rgba(255,255,255,0.3)"/>
    <circle cx="23" cy="10.5" r="3" fill="rgba(251,191,36,0.6)"/>
    <circle cx="26" cy="10.5" r="3" fill="rgba(251,191,36,0.4)"/>
    <rect x="3" y="8" width="10" height="3" fill="rgba(255,255,255,0.15)" rx="1"/>
  </svg>
);
export const ShieldIcon3D = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="shg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34d399"/><stop offset="100%" stopColor="#059669"/></linearGradient>
    </defs>
    <path d="M16 3 L28 7 L28 16 Q28 24 16 29 Q4 24 4 16 L4 7 Z" fill="url(#shg1)"/>
    <path d="M16 5 L26 8.5 L26 16 Q26 22.5 16 27" fill="rgba(255,255,255,0.1)"/>
    <polyline points="10,16 14,20 22,12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);
export const TrendingUpIcon3D = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="tg1" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="#34d399"/><stop offset="100%" stopColor="#059669"/></linearGradient>
    </defs>
    <polyline points="3,22 11,14 17,18 29,6" stroke="url(#tg1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <polyline points="22,6 29,6 29,13" stroke="url(#tg1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);
export const LogOutIcon3D = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M12 6 H6 A2 2 0 0 0 4 8 V24 A2 2 0 0 0 6 26 H12" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round"/>
    <polyline points="20,10 28,16 20,22" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="28" y1="16" x2="12" y2="16" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);
export const HomeIcon = HomeIcon3D;
export const StarIcon = StarIcon3D;
export const HistoryIcon = HistoryIcon3D;
export const UserIcon = UsersIcon3D;
export const WalletIcon = WalletIcon3D;
export const ZapIcon = ZapIcon3D;
export const CreditCardIcon = CreditCardIcon3D;
export const ShieldIcon = ShieldIcon3D;
export const UsersIcon = UsersIcon3D;
export const TrendingUpIcon = TrendingUpIcon3D;
export const LogOutIcon = LogOutIcon3D;
export const ArrowLeftIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 5l-7 7 7 7"/>
  </svg>
);
export const CopyIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
  </svg>
);
export const CheckIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
export const ShareIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
  </svg>
);
export const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
