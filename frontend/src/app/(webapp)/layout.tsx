'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { UserContext } from './context';
import Link from 'next/link';

function DuckLottie({ size = 180 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    let anim: any;
    (async () => {
      try {
        const lottie = (await import('lottie-web')).default;
        if (!ref.current) return;
        anim = lottie.loadAnimation({
          container: ref.current,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          path: '/duck.json',
        });
      } catch(e) {}
    })();
    return () => { if (anim) anim.destroy(); };
  }, []);
  return <div ref={ref} style={{ width: size, height: size }} />;
}

const HomeIcon = ({ a }: { a: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <path d="M12 2.1L2 10.5V21h7v-6h6v6h7V10.5L12 2.1z" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
  </svg>
);
const StarNavIcon = ({ a }: { a: boolean }) => (
  <img
    src="/stras.webp"
    alt="⭐"
    style={{
      width: 24, height: 24, objectFit: 'contain',
      animation: a ? 'starGlow 1.5s ease-in-out infinite' : 'none',
      opacity: a ? 1 : 0.35,
      filter: a ? 'none' : 'grayscale(1)',
    }}
  />
);
const HistoryIcon = ({ a }: { a: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <path d="M13 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3z" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
    <path d="M13 3v5l4 2-1.5 2.6L11 10V3h2z" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
  </svg>
);
const RatingIcon = ({ a }: { a: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <rect x="3" y="12" width="4" height="9" rx="1.5" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
    <rect x="10" y="7" width="4" height="14" rx="1.5" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
    <rect x="17" y="3" width="4" height="18" rx="1.5" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
  </svg>
);
const ProfileIcon = ({ a }: { a: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <circle cx="12" cy="8" r="4" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7H4z" fill={a ? "#FFD700" : "rgba(255,255,255,0.35)"}/>
  </svg>
);

const tabs = [
  { href: '/', label: 'Menyu', Icon: HomeIcon, match: (p: string) => p === '/' },
  { href: '/buy', label: 'Stars', Icon: StarNavIcon, match: (p: string) => p.startsWith('/buy') },
  { href: '/history', label: 'Tarix', Icon: HistoryIcon, match: (p: string) => p.startsWith('/history') },
  { href: '/rating', label: 'Reyting', Icon: RatingIcon, match: (p: string) => p.startsWith('/rating') },
  { href: '/referral', label: 'Profil', Icon: ProfileIcon, match: (p: string) => p.startsWith('/referral') },
];

export default function WebappLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [telegramId, setTelegramId] = useState('0');

  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    if (tg) { tg.ready(); tg.expand(); }
    const tgU = tg?.initDataUnsafe?.user;
    const tid = tgU?.id;
    if (tid) {
      setTelegramId(String(tid));
      fetch('/api/users/' + tid)
        .then(r => r.json())
        .then(u => { setUser(u); localStorage.setItem('user_' + tid, JSON.stringify(u)); setLoading(false); })
        .catch(() => { const c = localStorage.getItem('user_' + tid); if (c) setUser(JSON.parse(c)); setLoading(false); });
    } else {
      const p = new URLSearchParams(window.location.search);
      const t = p.get('tid');
      if (t) {
        setTelegramId(t);
        fetch('/api/users/' + t)
          .then(r => r.json())
          .then(u => { setUser(u); localStorage.setItem('user_' + t, JSON.stringify(u)); setLoading(false); })
          .catch(() => { const c = localStorage.getItem('user_' + t); if (c) setUser(JSON.parse(c)); setLoading(false); });
      } else { setLoading(false); }
    }
  }, []);

  useEffect(() => {
    if (!telegramId || telegramId === '0') return;
    const interval = setInterval(() => {
      fetch('/api/users/' + telegramId)
        .then(r => r.json())
        .then(u => { setUser(u); localStorage.setItem('user_' + telegramId, JSON.stringify(u)); })
        .catch(() => {});
    }, 30000);
    return () => clearInterval(interval);
  }, [telegramId]);

  const setUserAndCache = (u: any) => {
    setUser(u);
    if (telegramId !== '0') localStorage.setItem('user_' + telegramId, JSON.stringify(u));
  };

  const balance = parseFloat(user?.balance_uzs || 0);

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#0d1117', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0);opacity:0.4} 50%{transform:translateY(-10px);opacity:1} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes starGlow { 0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)} 50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.2)} }
      `}</style>
      <DuckLottie size={200} />
      <div style={{ animation: 'fadeUp 0.5s ease both', textAlign: 'center' }}>
        <div style={{ color: '#FFD700', fontSize: 22, fontWeight: 900, textShadow: '0 0 30px rgba(255,215,0,0.5)' }}>StarShop</div>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 4 }}>Telegram Stars</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: '#FFD700', animation: 'bounce 1s ease-in-out ' + (i * 0.2) + 's infinite' }} />
        ))}
      </div>
    </div>
  );

  return (
    <UserContext.Provider value={{ user, setUser: setUserAndCache, loading, telegramId }}>
      <div style={{ minHeight: '100vh', background: '#0a0a0a', paddingBottom: 80 }}>
        <div style={{ position: 'fixed', top: -150, left: -150, width: 500, height: 500, background: 'radial-gradient(circle, rgba(255,215,0,0.05), transparent 70%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />
        <div style={{ position: 'fixed', bottom: -100, right: -100, width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,140,0,0.04), transparent 70%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: 'rgba(10,10,10,0.75)', backdropFilter: 'blur(30px)', borderBottom: '1px solid rgba(255,215,0,0.08)', position: 'sticky', top: 0, zIndex: 50 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, overflow: 'hidden', background: 'linear-gradient(135deg,#1a1400,#0f0c00)', border: '1px solid rgba(255,215,0,0.2)', boxShadow: '0 4px 20px rgba(255,215,0,0.3)', flexShrink: 0 }}>
              <DuckLottie size={40} />
            </div>
            <span style={{ fontWeight: 900, fontSize: 18, background: 'linear-gradient(135deg,#FFD700,#FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>StarShop</span>
          </div>
          <Link href="/topup" style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,215,0,0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,215,0,0.2)', color: '#FFD700', borderRadius: 20, padding: '8px 16px', fontSize: 13, fontWeight: 800 }}>
            {balance.toLocaleString()} so'm <span style={{ fontSize: 18, fontWeight: 900 }}>+</span>
          </Link>
        </div>

        <style>{`
          @keyframes starGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)}50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.2)}}
          @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');
          input[type=number]::-webkit-inner-spin-button,
          input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
          input[type=number] { -moz-appearance: textfield; }
        `}</style>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"/>
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>

        <nav style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'rgba(8,8,8,0.85)', backdropFilter: 'blur(30px)', borderTop: '1px solid rgba(255,215,0,0.08)', display: 'flex', zIndex: 100 }}>
          {tabs.map(({ href, Icon, label, match }) => {
            const active = match(path);
            return (
              <Link key={href} href={href} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '10px 0', textDecoration: 'none', color: active ? '#FFD700' : 'rgba(255,255,255,0.3)', position: 'relative' }}>
                {active && <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 36, height: 3, background: 'linear-gradient(90deg,#FFD700,#FF8C00)', borderRadius: '0 0 6px 6px', boxShadow: '0 2px 10px rgba(255,215,0,0.7)' }} />}
                <div style={{ width: 42, height: 42, borderRadius: 14, background: active ? 'rgba(255,215,0,0.1)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                  <Icon a={active} />
                </div>
                <span style={{ fontSize: 10, fontWeight: active ? 800 : 500 }}>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </UserContext.Provider>
  );
}
