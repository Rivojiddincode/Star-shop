'use client';
import { useEffect, useState, useContext } from 'react';
// Font Awesome global style
const FA_STYLE = `
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');
  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  input[type=number] { -moz-appearance: textfield; }
`;
import { UserContext } from '../context';

const QUICK = [10000, 25000, 50000, 100000, 200000, 500000];
const CARD_NUMBER = '5614 6861 0233 0993';
const CARD_HOLDER = 'Nishanbayeva Shaxodat';
const SUPPORT = 'StarShopuz_support';

const payments = [
  { name: 'Click', img: '/click.png' },
  { name: 'Payme', img: '/payme.png' },
  { name: 'Humo', img: '/humo.jpg' },
  { name: 'Uzcard', img: '/uzcard.png' },
  { name: 'Uzum', img: '/uzum.png' },
  { name: 'Paynet', img: '/paynet.jpg' },
  { name: 'Sello', img: '/sello.png' },
  { name: 'AnorBank', img: '/anorbank.png' },
];

export default function TopupPage() {
  const { telegramId } = useContext(UserContext);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [method, setMethod] = useState<'inpay' | 'admin'>('inpay');
  const [cardCopied, setCardCopied] = useState(false);
  const [idCopied, setIdCopied] = useState(false);

  const handlePay = async () => {
    if (!amount || parseInt(amount) < 5000) { setError("Minimal 5,000 so'm"); return; }
    setError(''); setLoading(true);
    try {
      const res = await fetch('/api/payments/create', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: parseInt(amount), telegram_id: parseInt(telegramId), description: "StarShop balans to'ldirish" }),
      });
      const data = await res.json();
      if (data.pay_url) window.location.href = data.pay_url;
      else setError(data.detail || 'Xatolik');
    } catch { setError("Server bilan bog'lanib bo'lmadi"); }
    finally { setLoading(false); }
  };

  const copyCard = () => { navigator.clipboard.writeText(CARD_NUMBER.replace(/\s/g, '')); setCardCopied(true); setTimeout(() => setCardCopied(false), 2000); };
  const copyId = () => { navigator.clipboard.writeText(telegramId); setIdCopied(true); setTimeout(() => setIdCopied(false), 2000); };

  const openSupport = () => {
    const tg = (window as any).Telegram?.WebApp;
    const msg = `To'lov cheki\nID: ${telegramId}\nMiqdor: ${amount ? parseInt(amount).toLocaleString() : '?'} so'm`;
    if (tg?.openTelegramLink) tg.openTelegramLink(`https://t.me/${SUPPORT}?text=${encodeURIComponent(msg)}`);
    else window.open(`https://t.me/${SUPPORT}`, '_blank');
  };

  const stars = amount && parseInt(amount) >= 5000 ? Math.floor(parseInt(amount) / 200) : 0;

  return (
    <div style={{ color: '#fff', background: '#0a0a0a', minHeight: '100vh' }}>
      <style>{`@keyframes starGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)}50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.2)}}`}</style>
      <div style={{ padding: '16px' }}>

        {/* Method tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <button onClick={() => setMethod('inpay')} style={{ flex: 1, padding: '12px', borderRadius: 14, fontSize: 13, fontWeight: 700, border: `1px solid ${method === 'inpay' ? 'rgba(255,215,0,0.35)' : 'rgba(255,255,255,0.08)'}`, cursor: 'pointer', background: method === 'inpay' ? 'rgba(255,215,0,0.08)' : 'transparent', color: method === 'inpay' ? '#FFD700' : 'rgba(255,255,255,0.4)' }}>
            <i className="fa-solid fa-credit-card" style={{marginRight:6}}/> Karta orqali
          </button>
          <button onClick={() => setMethod('admin')} style={{ flex: 1, padding: '12px', borderRadius: 14, fontSize: 13, fontWeight: 700, border: `1px solid ${method === 'admin' ? 'rgba(255,215,0,0.35)' : 'rgba(255,255,255,0.08)'}`, cursor: 'pointer', background: method === 'admin' ? 'rgba(255,215,0,0.08)' : 'transparent', color: method === 'admin' ? '#FFD700' : 'rgba(255,255,255,0.4)' }}>
            <i className="fa-solid fa-user-gear" style={{marginRight:6}}/> Admin orqali
          </button>
        </div>

        {method === 'inpay' ? (
          <>
            {/* Payment icons — auto scroll */}
            <div style={{ marginBottom: 20, overflow: 'hidden' }}>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, marginBottom: 12 }}>To'lov tizimlari</div>
              <style>{`
                @keyframes marquee {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(-50%); }
                }
                .marquee-track { display: flex; gap: 12px; animation: marquee 12s linear infinite; width: max-content; }
                .marquee-track:hover { animation-play-state: paused; }
              `}</style>
              <div style={{ overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 40, background: 'linear-gradient(to right, #0a0a0a, transparent)', zIndex: 2, pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 40, background: 'linear-gradient(to left, #0a0a0a, transparent)', zIndex: 2, pointerEvents: 'none' }} />
                <div className="marquee-track">
                  {[...payments, ...payments].map((p, i) => (
                    <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                      <div style={{ width: 52, height: 52, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
                        <img src={p.img} alt={p.name} style={{ width: 40, height: 40, objectFit: 'contain' }} />
                      </div>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, whiteSpace: 'nowrap' }}>{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Amount */}
            <div style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,215,0,0.1)', borderRadius: 20, padding: '20px', marginBottom: 14 }}>
              <label style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', display: 'block', marginBottom: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Miqdor (so'm)</label>
              <style>{FA_STYLE}</style>
              <div style={{ position: 'relative', marginBottom: 14 }}>
                <i className="fa-solid fa-money-bill-transfer" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#FFD700', fontSize: 16, zIndex: 1 }} />
                <input type="number" min="0" max="999999" value={amount}
                  onChange={e => { const val = e.target.value.replace(/[^0-9]/g, ''); if (val === '' || parseInt(val) <= 999999) setAmount(val); }}
                  onKeyDown={e => { if (['-','.',',','e','E','+'].includes(e.key)) e.preventDefault(); }}
                  placeholder="0"
                  style={{ width: '100%', background: 'rgba(255,215,0,0.04)', border: '1.5px solid rgba(255,215,0,0.15)', borderRadius: 12, padding: '11px 12px 11px 42px', fontSize: 22, fontWeight: 800, color: '#FFD700', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {QUICK.map(a => (
                  <button key={a} onClick={() => setAmount(String(a))}
                    style={{ padding: '8px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700, cursor: 'pointer', background: amount === String(a) ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${amount === String(a) ? 'rgba(255,215,0,0.35)' : 'rgba(255,255,255,0.08)'}`, color: amount === String(a) ? '#FFD700' : 'rgba(255,255,255,0.35)' }}>
                    {a.toLocaleString()} so'm
                  </button>
                ))}
              </div>
            </div>

            {stars > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,215,0,0.05)', border: '1px solid rgba(255,215,0,0.15)', borderRadius: 12, padding: '12px 16px', marginBottom: 14 }}>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>Taxminiy Stars</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: '#FFD700', fontWeight: 900, fontSize: 18 }}>~{stars.toLocaleString()}</span>
                  <img src="/stras.webp" alt="⭐" style={{width:18,height:18,objectFit:'contain',animation:'starGlow 1.5s ease-in-out infinite'}}/>
                </div>
              </div>
            )}

            {error && <div style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', borderRadius: 12, padding: '12px 16px', color: '#f87171', fontSize: 13, marginBottom: 14, fontWeight: 600 }}>{error}</div>}

            <button onClick={handlePay} disabled={loading || !amount}
              style={{ width: '100%', padding: '16px', borderRadius: 16, border: 'none', cursor: amount ? 'pointer' : 'not-allowed', background: amount ? 'linear-gradient(135deg,#FFD700,#FF8C00)' : 'rgba(255,255,255,0.06)', color: amount ? '#000' : 'rgba(255,255,255,0.25)', fontWeight: 900, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: amount ? '0 4px 24px rgba(255,215,0,0.25)' : 'none' }}>
              {loading ? 'Yuklanmoqda...' : `${amount ? parseInt(amount).toLocaleString() : '0'} so'm to'lash`}
            </button>
          </>
        ) : (
          <>
            {/* Admin payment */}
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{ marginBottom: 12 }}><i className="fa-solid fa-user-gear" style={{fontSize:64,color:'#FFD700',filter:'drop-shadow(0 0 16px rgba(255,215,0,0.5))'}}/></div>
              <div style={{ fontWeight: 900, fontSize: 20, marginBottom: 8 }}>Admin orqali to'lash</div>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, lineHeight: 1.6 }}>
                Kartaga pul o'tkazing va checkni adminga yuboring — balans qo'shiladi!
              </p>
            </div>

            {/* Amount */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,215,0,0.1)', borderRadius: 16, padding: '16px', marginBottom: 14 }}>
              <label style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', display: 'block', marginBottom: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Miqdor (so'm)</label>
              <div style={{ position: 'relative', marginBottom: 10 }}>
                <i className="fa-solid fa-money-bill-transfer" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#FFD700', fontSize: 16, zIndex: 1 }} />
                <input type="number" min="0" max="999999" value={amount}
                  onChange={e => { const val = e.target.value.replace(/[^0-9]/g, ''); if (val === '' || parseInt(val) <= 999999) setAmount(val); }}
                  onKeyDown={e => { if (['-','.',',','e','E','+'].includes(e.key)) e.preventDefault(); }}
                  placeholder="0"
                  style={{ width: '100%', background: 'rgba(255,215,0,0.04)', border: '1.5px solid rgba(255,215,0,0.15)', borderRadius: 12, padding: '11px 12px 11px 42px', fontSize: 22, fontWeight: 800, color: '#FFD700', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {QUICK.map(a => (
                  <button key={a} onClick={() => setAmount(String(a))}
                    style={{ padding: '6px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: 'pointer', background: amount === String(a) ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${amount === String(a) ? 'rgba(255,215,0,0.35)' : 'rgba(255,255,255,0.08)'}`, color: amount === String(a) ? '#FFD700' : 'rgba(255,255,255,0.35)' }}>
                    {a.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* ID */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '14px 16px', marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 4 }}>Sizning ID</div>
                <div style={{ fontWeight: 800, fontSize: 16 }}>{telegramId}</div>
              </div>
              <button onClick={copyId} style={{ background: idCopied ? 'rgba(74,222,128,0.1)' : 'rgba(255,255,255,0.06)', border: `1px solid ${idCopied ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 10, padding: '8px 12px', color: idCopied ? '#4ade80' : 'rgba(255,255,255,0.5)', fontSize: 16, cursor: 'pointer' }}>
                {idCopied ? <i className="fa-solid fa-check" style={{color:'#4ade80'}}/> : <i className="fa-solid fa-copy" style={{color:'rgba(255,255,255,0.5)'}}/>}
              </button>
            </div>

            {/* Card */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,215,0,0.15)', borderRadius: 14, padding: '14px 16px', marginBottom: 20 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <svg width="24" height="16" viewBox="0 0 24 16" fill="none"><rect width="24" height="16" rx="3" fill="#1a237e"/><rect y="4" width="24" height="4" fill="#FFD700" opacity="0.9"/><rect x="2" y="11" width="8" height="2" rx="1" fill="rgba(255,255,255,0.5)"/></svg>
                  <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: '0.05em' }}>{CARD_NUMBER}</div>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>{CARD_HOLDER}</div>
              </div>
              <button onClick={copyCard} style={{ background: cardCopied ? 'rgba(74,222,128,0.1)' : 'rgba(255,215,0,0.08)', border: `1px solid ${cardCopied ? 'rgba(74,222,128,0.3)' : 'rgba(255,215,0,0.2)'}`, borderRadius: 10, padding: '8px 12px', color: cardCopied ? '#4ade80' : '#FFD700', fontSize: 16, cursor: 'pointer', flexShrink: 0 }}>
                {cardCopied ? <i className="fa-solid fa-check" style={{color:'#4ade80'}}/> : <i className="fa-solid fa-copy" style={{color:'#FFD700'}}/>}
              </button>
            </div>

            <button onClick={openSupport}
              style={{ width: '100%', padding: '16px', borderRadius: 16, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#FFD700,#FF8C00)', color: '#000', fontWeight: 900, fontSize: 16, marginBottom: 10, boxShadow: '0 4px 24px rgba(255,215,0,0.25)' }}>
              <i className="fa-solid fa-user-gear" style={{marginRight:8}}/> Admin bilan bog'lanish
            </button>
            <button onClick={() => setMethod('inpay')}
              style={{ width: '100%', padding: '14px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.4)', fontWeight: 700, fontSize: 15 }}>
              ← Orqaga
            </button>
          </>
        )}
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.15)', fontSize: 11, marginTop: 14 }}>🔒 Xavfsiz to'lov</p>
      </div>
    </div>
  );
}
