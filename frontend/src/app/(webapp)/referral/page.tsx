'use client';
import { useEffect, useState, useContext } from 'react';
import { UserContext } from '../context';

export default function ReferralPage() {
  const { user, telegramId } = useContext(UserContext);
  const [copied, setCopied] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (user?.username) {
      fetch(`/api/telegram/avatar-by-username?username=${user.username}`)
        .then(r => r.json()).then(d => { if (d.url) setAvatarUrl(d.url); }).catch(() => {});
    }
  }, [user]);

  const refLink = user ? `https://t.me/starshop_uz_bot?start=${user.referral_code}` : '';
  const copy = () => { navigator.clipboard.writeText(refLink); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const balance = parseFloat(user?.balance_uzs || 0);
  const letter = (user?.first_name || 'U')[0]?.toUpperCase();

  const openLink = (url: string) => {
    const tg = (window as any).Telegram?.WebApp;
    if (tg?.openTelegramLink) tg.openTelegramLink(url);
    else window.open(url, '_blank');
  };

  return (
    <div style={{ fontFamily: 'inherit', color: '#fff', background: '#0a0a0a' }}>
      <style>{`@keyframes starGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)}50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.15)}}`}</style>
      {/* Profile header */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '28px 16px 20px', borderBottom: '1px solid rgba(255,215,0,0.08)' }}>
        {avatarUrl ? (
          <img src={avatarUrl} alt="" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', marginBottom: 12, boxShadow: '0 8px 32px rgba(255,215,0,0.2)', border: '2px solid rgba(255,215,0,0.3)' }} onError={() => setAvatarUrl(null)} />
        ) : (
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#FFD700,#FF8C00)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 900, color: '#000', marginBottom: 12, boxShadow: '0 8px 32px rgba(255,215,0,0.25)' }}>
            {letter}
          </div>
        )}
        <div style={{ fontWeight: 900, fontSize: 20, marginBottom: 4 }}>{user?.first_name || ''}</div>
        {user?.username && <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 14 }}>@{user.username}</div>}
      </div>

      <div style={{ padding: '16px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          {[
            { icon: '💰', label: 'Balans', value: `${balance.toLocaleString()} so'm`, color: '#FFD700' },
            { icon: 'STAR', label: 'Jami Stars', value: `${user?.total_stars || 0}`, color: '#FFD700' },
          ].map(({ icon, label, value, color }) => (
            <div key={label} style={{ background: '#111', border: '1px solid rgba(255,215,0,0.1)', borderRadius: 16, padding: '16px' }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{icon === 'STAR' ? <img src="/stras.webp" alt="⭐" style={{width:22,height:22,objectFit:'contain',animation:'starGlow 2s ease-in-out infinite'}}/> : icon}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color }}>{value}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div style={{ background: '#111', border: '1px solid rgba(255,215,0,0.08)', borderRadius: 16, marginBottom: 14, overflow: 'hidden' }}>
          <div style={{ padding: '10px 16px', fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>ASOSIY</div>
          {[
            { label: 'Tarix', href: '/history' },
            { label: 'Takliflarim', href: '/referral' },
          ].map(({ label, href }) => (
            <a key={label} href={href} style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderTop: '1px solid rgba(255,255,255,0.04)', color: '#fff' }}>
              <span style={{ flex: 1, fontWeight: 600, fontSize: 15 }}>{label}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"/></svg>
            </a>
          ))}
        </div>

        <div style={{ background: '#111', border: '1px solid rgba(255,215,0,0.08)', borderRadius: 16, marginBottom: 14, overflow: 'hidden' }}>
          <div style={{ padding: '10px 16px', fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>SOZLAMALAR</div>
          <div onClick={() => openLink('https://t.me/StarShopuz_support')} style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderTop: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Qo'llab-quvvatlash</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>@StarShopuz_support</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
          <div onClick={() => openLink('https://t.me/Starshopuz_channel')} style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderTop: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Yangiliklar kanali</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>@Starshopuz_channel</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
        </div>

        {/* Referral */}
        <div style={{ background: '#111', border: '1px solid rgba(255,215,0,0.15)', borderRadius: 16, padding: '16px' }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: '#FFD700', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>👥 Referral</div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 14, lineHeight: 1.5 }}>Do'stlaringizni taklif qiling va bonus oling!</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(255,215,0,0.04)', border: '1px solid rgba(255,215,0,0.1)', borderRadius: 10, marginBottom: 14 }}>
            <span style={{ fontWeight: 600, fontSize: 14, display:'flex', alignItems:'center', gap:4 }}><img src="/stras.webp" alt="⭐" style={{width:16,height:16,objectFit:'contain',animation:'starGlow 2s ease-in-out infinite'}}/> Har bir xarid uchun</span>
            <span style={{ color: '#4ade80', fontWeight: 900, fontSize: 14 }}>+200 so'm</span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={copy} style={{ flex: 1, padding: '13px', borderRadius: 14, border: `1px solid ${copied ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.08)'}`, background: copied ? 'rgba(74,222,128,0.06)' : 'transparent', color: copied ? '#4ade80' : 'rgba(255,255,255,0.5)', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              {copied ? '✓ Nusxalandi' : '📋 Nusxalash'}
            </button>
            <button onClick={() => refLink && window.open(`https://t.me/share/url?url=${encodeURIComponent(refLink)}`)}
              style={{ flex: 1, padding: '13px', borderRadius: 14, border: 'none', background: 'linear-gradient(135deg,#FFD700,#FF8C00)', color: '#000', fontWeight: 900, fontSize: 13, cursor: 'pointer' }}>
              📤 Taklif qilish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
