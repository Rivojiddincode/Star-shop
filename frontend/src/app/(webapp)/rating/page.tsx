'use client';
import { useEffect, useState, useContext } from 'react';
import { UserContext } from '../context';

export default function RatingPage() {
  const { telegramId } = useContext(UserContext);
  const [leaders, setLeaders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users/leaderboard')
      .then(r => r.json())
      .then(data => { setLeaders(data.leaders || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div style={{ fontFamily: 'inherit', color: '#fff', background: '#0a0a0a' }}>
      <style>{`@keyframes starGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)}50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.15)}}`}</style>
      <div style={{ padding: '20px 16px 12px', textAlign: 'center', borderBottom: '1px solid rgba(255,215,0,0.08)' }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🏆</div>
        <div style={{ fontWeight: 900, fontSize: 20, color: '#FFD700', marginBottom: 4 }}>Bu hafta reytingi</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Eng ko'p Stars sotib olganlar</div>
      </div>

      <div style={{ padding: '12px 16px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', border: '3px solid rgba(255,215,0,0.2)', borderTopColor: '#FFD700', animation: 'spin 0.8s linear infinite' }} />
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        ) : leaders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(255,255,255,0.3)' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏆</div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Hali reyting yo'q</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Birinchi bo'ling!</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {leaders.map((u: any, i: number) => {
              const isMe = String(u.telegram_id) === String(telegramId);
              const isTop3 = i < 3;
              return (
                <div key={u.telegram_id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: isMe ? 'rgba(255,215,0,0.06)' : '#111', border: `1px solid ${isMe ? 'rgba(255,215,0,0.25)' : isTop3 ? 'rgba(255,215,0,0.12)' : 'rgba(255,255,255,0.04)'}`, borderRadius: 16 }}>
                  <div style={{ width: 32, textAlign: 'center', fontSize: isTop3 ? 22 : 13, fontWeight: 800, color: isTop3 ? '#FFD700' : 'rgba(255,255,255,0.3)', flexShrink: 0 }}>
                    {isTop3 ? medals[i] : `#${i + 1}`}
                  </div>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    {u.avatar_url ? (
                      <img src={u.avatar_url} alt="" style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#FFD700,#FF8C00)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: '#000' }}>
                        {(u.first_name || 'U')[0].toUpperCase()}
                      </div>
                    )}
                    {isMe && <div style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: '50%', background: '#4ade80', border: '2px solid #0a0a0a' }} />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                      {u.first_name || 'Foydalanuvchi'}
                      {isMe && <span style={{ fontSize: 10, background: 'rgba(255,215,0,0.1)', color: '#FFD700', padding: '2px 8px', borderRadius: 10, fontWeight: 800, border: '1px solid rgba(255,215,0,0.2)' }}>Siz</span>}
                    </div>
                    {u.username && <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12 }}>@{u.username}</div>}
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ color: '#FFD700', fontWeight: 900, fontSize: 16 }}>{(u.total_stars || 0).toLocaleString()}</div>
                    <div style={{ display:'flex', alignItems:'center', gap:3, color: 'rgba(255,255,255,0.25)', fontSize: 11 }}><img src="/stras.webp" alt="⭐" style={{width:12,height:12,objectFit:'contain',animation:'starGlow 2s ease-in-out infinite'}}/> Stars</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
