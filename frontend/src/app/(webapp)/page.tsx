'use client';
import { useEffect, useState, useContext } from 'react';
import { UserContext } from './context';
import Link from 'next/link';

export default function HomePage() {
  const { user } = useContext(UserContext);
  const [packages, setPackages] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/packages/').then(r => r.json()).then(setPackages).catch(() => {});
  }, []);

  const balance = parseFloat(user?.balance_uzs || 0);

  return (
    <div style={{ color: '#fff', background: '#0a0a0a', minHeight: '100vh' }}>
      <style>{`@keyframes starGlow{0%,100%{filter:drop-shadow(0 0 3px rgba(255,215,0,0.5));transform:scale(1)}50%{filter:drop-shadow(0 0 12px rgba(255,215,0,1));transform:scale(1.15)}}`}</style>
      <div style={{ padding: '16px' }}>

        {/* Balance card - glassmorphism */}
        <div style={{ background: 'rgba(255,215,0,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,215,0,0.15)', borderRadius: 24, padding: '24px 20px', marginBottom: 20, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, background: 'radial-gradient(circle, rgba(255,215,0,0.08), transparent)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 150, height: 150, background: 'radial-gradient(circle, rgba(255,140,0,0.06), transparent)', borderRadius: '50%' }} />
          <div style={{ fontSize: 11, color: 'rgba(255,215,0,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="14" rx="2" stroke="#FFD700" strokeWidth="1.8"/><path d="M2 10H22" stroke="#FFD700" strokeWidth="1.8"/><circle cx="17" cy="14" r="1.5" fill="#FFD700"/></svg>
            Balansingiz
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, color: '#FFD700', marginBottom: 6, textShadow: '0 0 40px rgba(255,215,0,0.4)', letterSpacing: '-0.02em' }}>
            {balance.toLocaleString()} <span style={{ fontSize: 18, color: 'rgba(255,215,0,0.5)' }}>so'm</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20, color: 'rgba(255,215,0,0.5)', fontSize: 13 }}>
            <img src="/stras.webp" alt="⭐" style={{width:16,height:16,objectFit:"contain",animation:"starGlow 2s ease-in-out infinite",display:"inline-block",verticalAlign:"middle",flexShrink:0}}/>
            {user?.total_stars || 0} Stars
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link href="/topup" style={{ flex: 1, background: 'linear-gradient(135deg,#FFD700,#FF8C00)', borderRadius: 14, padding: '13px', textAlign: 'center', color: '#000', fontWeight: 900, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: '0 4px 24px rgba(255,215,0,0.35)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L4.5 13.5H11L10 22L20 10H13.5L13 2Z" fill="#000"/></svg>
              To'ldirish
            </Link>
            <Link href="/buy" style={{ flex: 1, background: 'rgba(255,215,0,0.06)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,215,0,0.2)', borderRadius: 14, padding: '13px', textAlign: 'center', color: '#FFD700', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <img src="/stras.webp" alt="⭐" style={{width:16,height:16,objectFit:"contain",animation:"starGlow 2s ease-in-out infinite",display:"inline-block",verticalAlign:"middle",flexShrink:0}}/>
              Stars sotib olish
            </Link>
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12, fontWeight: 700 }}>Tezkor amallar</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 22 }}>
          {[
            { href: '/buy', label: 'Stars', color: '#FFD700', svg: <img src="/stras.webp" alt="⭐" style={{width:24,height:24,objectFit:"contain",animation:"starGlow 2s ease-in-out infinite",display:"inline-block",verticalAlign:"middle",flexShrink:0}}/> },
            { href: '/topup', label: "To'ldirish", color: 'rgba(255,255,255,0.7)', svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="14" rx="2" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8"/><path d="M2 10H22" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8"/><circle cx="17" cy="14" r="1.5" fill="rgba(255,255,255,0.7)"/></svg> },
            { href: '/history', label: 'Tarix', color: 'rgba(255,255,255,0.7)', svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8"/><path d="M12 7V12L15 15" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round"/></svg> },
            { href: '/referral', label: 'Profil', color: 'rgba(255,255,255,0.7)', svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.5" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8"/><path d="M2 19C2 16.7909 5.13401 15 9 15C12.866 15 16 16.7909 16 19" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round"/><circle cx="17" cy="9" r="2.5" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"/><path d="M17 13C19.2091 13 21 14.1193 21 15.5" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round"/></svg> },
          ].map(({ href, svg, label }) => (
            <Link key={href} href={href} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '14px 6px', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 18 }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{svg}</div>
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>{label}</span>
            </Link>
          ))}
        </div>

        {/* Packages */}
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12, fontWeight: 700 }}>Stars paketlari</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {packages.slice(0, 5).map((pkg: any) => (
            <Link key={pkg.id} href="/buy" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: pkg.is_popular ? 'rgba(255,215,0,0.05)' : 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid ' + (pkg.is_popular ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.05)'), borderRadius: 18, color: '#fff', position: 'relative', overflow: 'hidden' }}>
              {pkg.is_popular && <div style={{ position: 'absolute', top: 0, right: 0, background: 'linear-gradient(135deg,#FFD700,#FF8C00)', color: '#000', fontSize: 10, fontWeight: 900, padding: '4px 14px', borderBottomLeftRadius: 12 }}>TOP</div>}
              <div style={{ width: 46, height: 46, borderRadius: 14, background: 'rgba(255,215,0,0.06)', border: '1px solid rgba(255,215,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{pkg.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 15, display: 'flex', alignItems: 'center', gap: 5 }}>
                  {pkg.stars.toLocaleString()}
                  <img src="/stras.webp" alt="⭐" style={{width:16,height:16,objectFit:"contain",animation:"starGlow 2s ease-in-out infinite",display:"inline-block",verticalAlign:"middle",flexShrink:0}}/>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 2 }}>{pkg.name}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: pkg.is_popular ? '#FFD700' : 'rgba(255,255,255,0.8)', fontWeight: 900, fontSize: 15 }}>{parseFloat(pkg.price_uzs).toLocaleString()}</div>
                <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11 }}>so'm</div>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
