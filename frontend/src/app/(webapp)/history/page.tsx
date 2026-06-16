'use client';
import { useEffect, useState, useContext } from 'react';
import { UserContext } from '../context';
import Link from 'next/link';

function formatDate(dateStr: string) {
  if (!dateStr) return '';
  const d = new Date(dateStr.includes("T") ? dateStr : dateStr.replace(" ", "T") + "Z");
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return 'Hozirgina';
  if (mins < 60) return `${mins} daqiqa oldin`;
  if (hours < 24) return `${hours} soat oldin`;
  if (days < 7) return `${days} kun oldin`;
  return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
}

export default function HistoryPage() {
  const { telegramId } = useContext(UserContext);
  const [payments, setPayments] = useState<any[]>([]);
  const [stars, setStars] = useState<any[]>([]);
  const [tab, setTab] = useState<'topup' | 'stars'>('topup');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!telegramId || telegramId === '0') return;
    fetch(`/api/payments/history?telegram_id=${telegramId}`)
      .then(r => r.json())
      .then(d => { setPayments(d.topups || []); setStars(d.stars || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [telegramId]);

  const list = tab === 'topup' ? payments : stars;

  return (
    <div style={{ fontFamily: 'inherit', color: '#fff', background: '#0a0a0a' }}>
      <style>{`@keyframes starGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)}50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.15)}}`}</style>
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px', borderBottom: '1px solid rgba(255,215,0,0.08)' }}>
        {[
          { key: 'topup', label: '💳 To\'ldirish' },
          { key: 'stars', label: 'Stars' },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setTab(key as any)} style={{ flex: 1, padding: '10px', borderRadius: 12, fontSize: 13, fontWeight: 700, border: `1px solid ${tab === key ? 'rgba(255,215,0,0.35)' : 'rgba(255,255,255,0.06)'}`, cursor: 'pointer', background: tab === key ? 'rgba(255,215,0,0.08)' : 'transparent', color: tab === key ? '#FFD700' : 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            {key === 'stars' ? <img src="/stras.webp" alt="⭐" style={{width:16,height:16,objectFit:'contain',animation:tab==='stars'?'starGlow 1.5s ease-in-out infinite':'none',opacity:tab==='stars'?1:0.4}}/> : '💳'} {label}
          </button>
        ))}
      </div>

      <div style={{ padding: '16px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', border: '3px solid rgba(255,215,0,0.2)', borderTopColor: '#FFD700', animation: 'spin 0.8s linear infinite' }} />
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        ) : list.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 0', gap: 12 }}>
            <div style={{ fontSize: 48, opacity: 0.4 }}>{tab === 'topup' ? '💳' : <img src="/stras.webp" alt="⭐" style={{width:56,height:56,objectFit:'contain',animation:'starGlow 2s ease-in-out infinite'}}/>}</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: 'rgba(255,255,255,0.5)' }}>Tarix bo'sh</div>
            <Link href={tab === 'topup' ? '/topup' : '/buy'} style={{ marginTop: 8, background: 'linear-gradient(135deg,#FFD700,#FF8C00)', color: '#000', borderRadius: 20, padding: '10px 24px', fontSize: 13, fontWeight: 900 }}>
              {tab === 'topup' ? '+ Balans to\'ldirish' : <span style={{display:'flex',alignItems:'center',gap:6}}><img src="/stras.webp" alt="⭐" style={{width:16,height:16,objectFit:'contain'}}/> Stars sotib olish</span>}
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {list.map((p: any, i: number) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: '#111', border: '1px solid rgba(255,215,0,0.08)', borderRadius: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,215,0,0.06)', border: '1px solid rgba(255,215,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                  {tab === 'topup' ? '💳' : <img src="/stras.webp" alt="⭐" style={{width:24,height:24,objectFit:"contain",animation:"starGlow 2s ease-in-out infinite"}}/>}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: tab === 'topup' ? '#FFD700' : '#fff' }}>
                    {tab === 'topup' ? `+${parseFloat(p.amount_uzs).toLocaleString()} so'm` : `${p.stars} Stars → @${p.username}`}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 3 }}>🕐 {formatDate(p.created_at)}</div>
                </div>
                <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 800, flexShrink: 0, background: 'rgba(74,222,128,0.08)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.15)' }}>✓</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
