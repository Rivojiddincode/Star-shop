'use client';
import { useEffect, useState, useRef, useContext } from 'react';
import { UserContext } from '../context';

const QUICK_AMOUNTS = [50, 75, 100, 250, 500, 1000, 2500, 5000];
const COLORS = [['#FFD700','#FF8C00'],['#f472b6','#db2777'],['#a78bfa','#7c3aed'],['#4ade80','#16a34a'],['#fb923c','#ea580c'],['#60a5fa','#2563eb']];
function getColor(name: string) {
  let h = 0; for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return COLORS[Math.abs(h) % COLORS.length];
}

function StarIcon({ size = 18 }: { size?: number; filled?: boolean }) {
  return <img src="/stras.webp" alt="⭐" style={{width:size,height:size,objectFit:"contain",animation:"starGlow 2s ease-in-out infinite",display:"inline-block",verticalAlign:"middle",flexShrink:0}}/>;
}

export default function BuyPage() {
  const { user, setUser, telegramId } = useContext(UserContext);
  const [username, setUsername] = useState('');
  const [myUsername, setMyUsername] = useState('');
  const [starsAmount, setStarsAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [pricePerStar, setPricePerStar] = useState(200);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const debounceRef = useRef<any>(null);

  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    const tgU = tg?.initDataUnsafe?.user;
    if (tgU?.username) { setMyUsername(tgU.username); setUsername(tgU.username); }
    fetch('/api/packages/rate').then(r => r.json()).then(d => setPricePerStar(d.one_star_uzs)).catch(() => {});
  }, []);

  useEffect(() => {
    setAvatarUrl(null);
    if (!username || username.length < 3) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/telegram/avatar-by-username?username=${username}`);
        const data = await res.json();
        if (data.url) setAvatarUrl(data.url);
      } catch {}
    }, 800);
    return () => clearTimeout(debounceRef.current);
  }, [username]);

  const handleStarsInput = (val: string) => setStarsAmount(val.replace(/[^0-9]/g, ''));
  const totalPrice = starsAmount ? Math.round(parseInt(starsAmount) * pricePerStar) : 0;
  const balance = parseFloat(user?.balance_uzs || 0);
  const canAfford = balance >= totalPrice && totalPrice > 0;
  const isSelf = myUsername && username.toLowerCase() === myUsername.toLowerCase();
  const [c1, c2] = getColor(username || 'U');
  const letter = (username || 'U')[0]?.toUpperCase();

  const openProfile = () => {
    if (!username) return;
    const tg = (window as any).Telegram?.WebApp;
    if (tg?.openTelegramLink) tg.openTelegramLink(`https://t.me/${username}`);
    else window.open(`https://t.me/${username}`, '_blank');
  };

  const handleBuy = async () => {
    if (!username) { setError("Username kiriting"); return; }
    if (!starsAmount || parseInt(starsAmount) < 50) { setError("Minimal 50 Stars"); return; }
    if (!canAfford) { setError("Balans yetarli emas!"); return; }
    setError(''); setLoading(true);
    try {
      const res = await fetch('/api/payments/send-stars', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, amount: parseInt(starsAmount), telegram_id: parseInt(telegramId) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Xatolik');
      setSuccess(`${starsAmount} Stars @${username} ga yuborildi!`);
      setStarsAmount('');
      fetch(`/api/users/${telegramId}`).then(r => r.json()).then(setUser).catch(() => {});
      setTimeout(() => setSuccess(''), 6000);
    } catch(e: any) { setError(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ fontFamily: 'inherit', color: '#fff', background: '#0a0a0a' }}>
      <style>{`@keyframes starGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)}50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.15)}}`}</style>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px', borderBottom: '1px solid rgba(255,215,0,0.08)', overflowX: 'auto' }}>
        {['Stars olish', 'Premium olish', 'Gift olish'].map((tab, i) => (
          <button key={tab} style={{ padding: '8px 16px', borderRadius: 20, fontSize: 13, fontWeight: 700, border: `1px solid ${i === 0 ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)'}`, cursor: 'pointer', whiteSpace: 'nowrap', background: i === 0 ? 'rgba(255,215,0,0.1)' : 'transparent', color: i === 0 ? '#FFD700' : 'rgba(255,255,255,0.4)' }}>
            {tab}
          </button>
        ))}
      </div>

      <div style={{ padding: '20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, justifyContent: 'center' }}>
          <StarIcon size={28} />
          <h2 style={{ fontSize: 20, fontWeight: 900, color: '#FFD700', margin: 0 }}>Telegram Stars sotib olish</h2>
        </div>

        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginBottom: 8, display: 'block', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Qabul qiluvchi</label>
          <div style={{ display: 'flex', background: '#111', border: '1px solid rgba(255,215,0,0.15)', borderRadius: 14, overflow: 'hidden', alignItems: 'center' }}>
            <div style={{ padding: '0 4px 0 14px', color: 'rgba(255,215,0,0.4)', fontSize: 16, fontWeight: 700 }}>@</div>
            <input type="text" value={username} onChange={e => setUsername(e.target.value.replace('@','').replace(/\s/g,''))}
              placeholder="Username kiriting" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
              style={{ flex: 1, background: 'none', border: 'none', color: '#fff', fontSize: 15, outline: 'none', padding: '14px 8px', fontWeight: 600 }} />
            <button onClick={() => myUsername && setUsername(myUsername)}
              style={{ margin: '6px', padding: '9px 14px', background: 'linear-gradient(135deg,#FFD700,#FF8C00)', border: 'none', borderRadius: 10, color: '#000', fontSize: 12, fontWeight: 900, cursor: 'pointer', flexShrink: 0 }}>
              O'zim uchun
            </button>
          </div>
          {username && username.length >= 3 && (
            <div onClick={openProfile} style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'rgba(255,215,0,0.04)', border: '1px solid rgba(255,215,0,0.1)', borderRadius: 14, cursor: 'pointer' }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                {avatarUrl ? (
                  <img src={avatarUrl} alt="" style={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover', display: 'block' }} onError={() => setAvatarUrl(null)} />
                ) : (
                  <div style={{ width: 46, height: 46, borderRadius: '50%', background: `linear-gradient(135deg,${c1},${c2})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 900, color: '#000' }}>{letter}</div>
                )}
                <div style={{ position: 'absolute', bottom: 1, right: 1, width: 13, height: 13, borderRadius: '50%', background: '#4ade80', border: '2px solid #0a0a0a' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>@{username}</div>
                <div style={{ color: '#FFD700', fontSize: 12, fontWeight: 600 }}>Telegram da ko'rish →</div>
              </div>
              {isSelf && <span style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.3)', color: '#FFD700', fontSize: 10, fontWeight: 800, padding: '4px 10px', borderRadius: 20, flexShrink: 0 }}>O'zim</span>}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
          )}
        </div>

        {/* Stars amount */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginBottom: 8, display: 'block', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Stars miqdori</label>
          <div style={{ display: 'flex', background: '#111', border: '1px solid rgba(255,215,0,0.15)', borderRadius: 14, overflow: 'hidden', alignItems: 'center' }}>
            <div style={{ padding: '0 12px', display: 'flex', alignItems: 'center' }}><StarIcon size={18} /></div>
            <input type="text" inputMode="numeric" pattern="[0-9]*" value={starsAmount} onChange={e => handleStarsInput(e.target.value)} placeholder="Stars miqdori"
              style={{ flex: 1, background: 'none', border: 'none', color: '#fff', fontSize: 15, outline: 'none', padding: '14px 0', fontWeight: 600 }} />
            <div style={{ padding: '0 14px', color: '#FFD700', fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap' }}>
              {totalPrice > 0 ? `${totalPrice.toLocaleString()} so'm` : "0 so'm"}
            </div>
          </div>
        </div>

        {/* Quick amounts */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {QUICK_AMOUNTS.map(a => (
            <button key={a} onClick={() => setStarsAmount(String(a))}
              style={{ padding: '9px 16px', borderRadius: 20, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: starsAmount === String(a) ? 'rgba(255,215,0,0.12)' : 'rgba(255,255,255,0.04)', border: `1px solid ${starsAmount === String(a) ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)'}`, color: starsAmount === String(a) ? '#FFD700' : 'rgba(255,255,255,0.5)' }}>
              {a}
            </button>
          ))}
        </div>

        {starsAmount && parseInt(starsAmount) >= 50 && (
          <div style={{ background: '#111', border: '1px solid rgba(255,215,0,0.12)', borderRadius: 14, padding: '14px 16px', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>{starsAmount} Stars × {pricePerStar} so'm</span>
              <span style={{ color: '#fff', fontWeight: 700 }}>{totalPrice.toLocaleString()} so'm</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>Balansingiz</span>
              <span style={{ color: canAfford ? '#4ade80' : '#f87171', fontWeight: 700 }}>{balance.toLocaleString()} so'm</span>
            </div>
          </div>
        )}

        {error && <div style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', borderRadius: 12, padding: '12px 16px', color: '#f87171', fontSize: 13, marginBottom: 12, fontWeight: 600 }}>{error}</div>}
        {success && <div style={{ background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: 12, padding: '12px 16px', color: '#4ade80', fontSize: 13, marginBottom: 12, fontWeight: 600 }}>✅ {success}</div>}

        <button onClick={handleBuy} disabled={loading}
          style={{ width: '100%', padding: '16px', borderRadius: 16, border: 'none', cursor: canAfford && username && starsAmount && !loading ? 'pointer' : 'not-allowed', background: canAfford && username && starsAmount ? 'linear-gradient(135deg,#FFD700,#FF8C00)' : 'rgba(255,255,255,0.06)', color: canAfford && username && starsAmount ? '#000' : 'rgba(255,255,255,0.25)', fontWeight: 900, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: canAfford && username && starsAmount ? '0 4px 24px rgba(255,215,0,0.3)' : 'none' }}>
          {loading ? (
            <><div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#000', animation: 'spin 0.8s linear infinite' }} />
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            Yuborilmoqda...</>
          ) : (
            <><StarIcon size={18} filled={!!(canAfford && username && starsAmount)} />
            {!username ? 'Username kiriting' : !starsAmount ? 'Stars miqdorini kiriting' : !canAfford ? 'Balans yetarli emas' : `${starsAmount} Stars yuborish`}</>
          )}
        </button>
      </div>
    </div>
  );
}
