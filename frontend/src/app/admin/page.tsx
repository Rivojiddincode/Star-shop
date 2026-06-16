'use client';
import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [dashboard, setDashboard] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [tab, setTab] = useState('dashboard');
  const [error, setError] = useState('');

  const login = async () => {
    const res = await fetch('/api/admin/dashboard', {
      headers: { 'x-admin-password': password }
    });
    if (res.ok) {
      const data = await res.json();
      setDashboard(data);
      setLoggedIn(true);
      setError('');
    } else {
      setError('Noto\'g\'ri parol!');
    }
  };

  const loadUsers = async () => {
    const res = await fetch('/api/admin/users', { headers: { 'x-admin-password': password } });
    if (res.ok) setUsers(await res.json());
  };

  const loadPayments = async () => {
    const res = await fetch('/api/admin/payments', { headers: { 'x-admin-password': password } });
    if (res.ok) setPayments(await res.json());
  };

  useEffect(() => {
    if (loggedIn) {
      if (tab === 'users') loadUsers();
      if (tab === 'payments') loadPayments();
    }
  }, [tab, loggedIn]);

  if (!loggedIn) return (
    <div style={{minHeight:'100vh',background:'#0a0a1a',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'-apple-system,BlinkMacSystemFont,sans-serif'}}>
      <div style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:24,padding:40,width:320}}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{fontSize:40,marginBottom:8}}>⭐</div>
          <h2 style={{color:'#fff',margin:0,fontSize:20}}>StarShop Admin</h2>
        </div>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && login()}
          placeholder="Parol..."
          style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:12,padding:'13px 16px',fontSize:15,color:'#fff',outline:'none',boxSizing:'border-box',marginBottom:12}}/>
        {error && <p style={{color:'#f87171',fontSize:13,marginBottom:12}}>{error}</p>}
        <button onClick={login} style={{width:'100%',padding:14,borderRadius:14,border:'none',background:'linear-gradient(135deg,#FFD700,#FFA500)',color:'#000',fontWeight:700,fontSize:15,cursor:'pointer'}}>
          Kirish
        </button>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:'100vh',background:'#0a0a1a',fontFamily:'-apple-system,BlinkMacSystemFont,sans-serif',color:'#fff'}}>
      <div style={{background:'rgba(255,255,255,0.04)',borderBottom:'1px solid rgba(255,255,255,0.08)',padding:'14px 20px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <span style={{fontSize:22}}>⭐</span>
          <span style={{fontWeight:700,fontSize:17}}>StarShop Admin</span>
        </div>
        <button onClick={() => setLoggedIn(false)} style={{background:'rgba(255,255,255,0.08)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:10,padding:'6px 14px',color:'rgba(255,255,255,0.6)',cursor:'pointer',fontSize:13}}>
          Chiqish
        </button>
      </div>

      <div style={{display:'flex',gap:8,padding:'14px 16px',borderBottom:'1px solid rgba(255,255,255,0.06)'}}>
        {['dashboard','users','payments'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{padding:'8px 16px',borderRadius:20,fontSize:12,fontWeight:600,cursor:'pointer',border:'none',background:tab===t?'#FFD700':'rgba(255,255,255,0.06)',color:tab===t?'#000':'rgba(255,255,255,0.5)'}}>
            {t === 'dashboard' ? '📊 Dashboard' : t === 'users' ? '👥 Foydalanuvchilar' : '💳 To\'lovlar'}
          </button>
        ))}
      </div>

      <div style={{padding:16}}>
        {tab === 'dashboard' && dashboard && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
            {[
              {label:'Foydalanuvchilar',value:dashboard.users,icon:'👥'},
              {label:"To'lovlar",value:dashboard.payments,icon:'💳'},
              {label:'Daromad (UZS)',value:parseFloat(dashboard.revenue_uzs).toLocaleString(),icon:'💰'},
            ].map(({label,value,icon}) => (
              <div key={label} style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:16,padding:20,textAlign:'center'}}>
                <div style={{fontSize:28,marginBottom:8}}>{icon}</div>
                <div style={{fontSize:22,fontWeight:800,color:'#FFD700'}}>{value}</div>
                <div style={{color:'rgba(255,255,255,0.4)',fontSize:12,marginTop:4}}>{label}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'users' && (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {users.map((u:any) => (
              <div key={u.id} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:14,padding:'14px 16px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div>
                  <div style={{fontWeight:600,fontSize:14}}>{u.first_name} {u.username ? `@${u.username}` : ''}</div>
                  <div style={{color:'rgba(255,255,255,0.4)',fontSize:12}}>ID: {u.telegram_id}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{color:'#FFD700',fontWeight:700}}>{parseFloat(u.balance_uzs).toLocaleString()} UZS</div>
                  <div style={{color:'rgba(255,255,255,0.3)',fontSize:12}}>{u.total_stars} ⭐</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'payments' && (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {payments.map((p:any) => (
              <div key={p.id} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:14,padding:'14px 16px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div>
                  <div style={{fontWeight:600,fontSize:14}}>#{p.id} · User {p.user_id}</div>
                  <div style={{color:'rgba(255,255,255,0.4)',fontSize:12}}>{p.created_at?.slice(0,16)}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{color:'#FFD700',fontWeight:700}}>{parseFloat(p.amount_uzs).toLocaleString()} UZS</div>
                  <span style={{fontSize:11,padding:'2px 8px',borderRadius:8,background:p.status==='APPROVED'?'rgba(74,222,128,0.12)':'rgba(251,191,36,0.12)',color:p.status==='APPROVED'?'#4ade80':'#fbbf24'}}>{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
