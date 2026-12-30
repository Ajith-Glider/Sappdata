import { useState } from 'react';
import { Bell, ChevronLeft, Compass, Flame, Globe, Heart, MapPin, Menu, Search, SlidersHorizontal, Star, X } from 'lucide-react';

const CAMPAIGNS = [
  { title: 'Earthquake in palu', sub: 'Urgent relief & aid support', color: '#334155', accent: '#94a3b8' },
  { title: 'Tsunami in palu', sub: 'Emergency medical supplies', color: '#ca8a04', accent: '#fde047' },
  { title: 'Humanity Project', sub: 'Clean water & shelter fund', color: '#0284c7', accent: '#38bdf8' },
  { title: 'The Poor People', sub: 'Daily meals & education', color: '#78716c', accent: '#d6d3d1' },
];

export function CampaignScreen({ interactive = false }) {
  const [filter, setFilter] = useState('');
  const visible = CAMPAIGNS.filter((c) =>
    c.title.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ffffff' }}>
      {/* Purple Top App Header */}
      <div
        style={{
          background: 'linear-gradient(155deg, #6d28d9 0%, #5b21b6 100%)',
          color: '#ffffff',
          padding: '32px 16px 20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <ChevronLeft size={16} />
          <SlidersHorizontal size={14} />
        </div>
        <div style={{ fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.3, marginBottom: 16 }}>
          Search
          <br />
          campaign here
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            borderBottom: '1px solid rgba(255,255,255,0.45)',
            paddingBottom: 6,
          }}
        >
          {interactive ? (
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Find the campaign ..."
              aria-label="Filter mock campaigns"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontSize: '0.68rem',
              }}
            />
          ) : (
            <span style={{ flex: 1, fontSize: '0.68rem', opacity: 0.78 }}>Find the campaign ...</span>
          )}
          <Search size={12} style={{ opacity: 0.9 }} />
        </div>
      </div>

      {/* Body with vertical TRENDING label */}
      <div style={{ display: 'flex', flex: 1, minHeight: 280 }}>
        <div
          style={{
            width: 34,
            background: '#f8fafc',
            borderRight: '1px solid #eef2f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              fontSize: '0.58rem',
              letterSpacing: '0.18em',
              fontWeight: 600,
              color: '#64748b',
            }}
          >
            TRENDING
          </span>
        </div>

        <div style={{ flex: 1, padding: '12px 12px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {visible.map((item) => (
            <div
              key={item.title}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                paddingBottom: 10,
                borderBottom: '1px solid #f1f5f9',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 6,
                  flexShrink: 0,
                  background: `linear-gradient(135deg, ${item.color}, ${item.accent})`,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: '#1e293b',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </div>
                <div style={{ fontSize: '0.58rem', color: '#94a3b8' }}>{item.sub}</div>
              </div>
            </div>
          ))}
          {visible.length === 0 && (
            <div style={{ fontSize: '0.68rem', color: '#94a3b8', paddingTop: 12 }}>
              No matching campaigns
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function FeedScreen() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ffffff' }}>
      <div
        style={{
          background: 'linear-gradient(135deg, #4528dc 0%, #7c4fe0 100%)',
          color: '#fff',
          padding: '26px 14px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.78rem',
          fontWeight: 600,
        }}
      >
        <Menu size={14} />
        <span>Trending</span>
        <Globe size={14} />
      </div>

      <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[
          { author: 'Ami Koehler', handle: '@croppedshot', time: '3 minutes ago', grad: 'linear-gradient(135deg, #cbd5e1, #94a3b8)' },
          { author: 'Detra Mcmunn', handle: '@croppedshot', time: '15 minutes ago', grad: 'linear-gradient(135deg, #e2e8f0, #a8a29e)' },
        ].map((post) => (
          <div key={post.author}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 22, height: 22, borderRadius: 999, background: '#7c4fe0' }} />
                <div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 600, color: '#1e293b' }}>{post.author}</div>
                  <div style={{ fontSize: '0.55rem', color: '#94a3b8' }}>{post.handle}</div>
                </div>
              </div>
              <span style={{ fontSize: '0.52rem', color: '#64748b' }}>{post.time}</span>
            </div>
            <div
              style={{
                height: 82,
                borderRadius: 8,
                background: post.grad,
                marginBottom: 6,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <svg width="100%" height="100%" viewBox="0 0 200 80" preserveAspectRatio="none">
                <path d="M0 60 Q55 30 110 52 T200 42 L200 80 L0 80 Z" fill="rgba(255,255,255,0.28)" />
              </svg>
            </div>
            <p style={{ fontSize: '0.54rem', color: '#64748b', lineHeight: 1.45 }}>
              Griffith Observatory &amp; coastal skatepark views captured right inside your sApp feed.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnalyticsScreen() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc', position: 'relative' }}>
      {/* Faint Map Grid Top */}
      <div
        style={{
          height: 88,
          background:
            'linear-gradient(90deg, rgba(148,163,184,0.14) 1px, transparent 1px) 0 0 / 24px 24px, linear-gradient(rgba(148,163,184,0.14) 1px, transparent 1px) 0 0 / 24px 24px, #f1f5f9',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 16,
          paddingBottom: 14,
        }}
      >
        <div style={{ width: 22, height: 22, borderRadius: 999, background: '#334155', border: '2px solid #fff' }} />
        <div style={{ width: 22, height: 22, borderRadius: 999, background: '#7c4fe0', border: '2px solid #fff' }} />
      </div>

      {/* Dark Analytics Card */}
      <div
        style={{
          margin: '-10px 14px 0',
          borderRadius: 12,
          background: 'linear-gradient(160deg, #1e293b 0%, #334155 100%)',
          color: '#fff',
          padding: '16px 14px 12px',
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.28)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ textAlign: 'center' }}>
            <Heart size={11} style={{ opacity: 0.7 }} />
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#a78bfa' }}>138</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 600 }}>Detra Mcmunn</div>
            <div style={{ fontSize: '0.52rem', opacity: 0.7 }}>Long Beach, CA</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Compass size={11} style={{ opacity: 0.7 }} />
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>28,3</div>
          </div>
        </div>

        {/* Wave Chart SVG */}
        <svg width="100%" height="58" viewBox="0 0 200 58" fill="none">
          <path
            d="M0 36 Q28 12 56 32 T112 24 T168 38 T200 22"
            stroke="#a78bfa"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d="M0 44 Q35 28 70 40 T140 20 T200 36"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <div style={{ width: 26, height: 26, borderRadius: 999, background: '#a78bfa', border: '2px solid #fff' }} />
        </div>
      </div>

      {/* White Lower Stats Card */}
      <div
        style={{
          margin: '0 14px',
          background: '#ffffff',
          borderBottomLeftRadius: 12,
          borderBottomRightRadius: 12,
          padding: '16px 14px',
          boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)',
        }}
      >
        {[
          { val: '35:22', pct: '48%' },
          { val: '1658', pct: '74%' },
        ].map((row) => (
          <div key={row.val} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 600, color: '#334155', width: 34 }}>{row.val}</span>
            <div style={{ flex: 1, height: 5, borderRadius: 999, background: '#e2e8f0' }}>
              <div style={{ width: row.pct, height: '100%', borderRadius: 999, background: '#7c4fe0' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Floating Close + Tab Icons */}
      <div style={{ marginTop: 'auto', padding: '14px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 999,
            background: '#1e293b',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={13} />
        </div>
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-around', color: '#94a3b8' }}>
          <Globe size={13} />
          <Flame size={13} />
          <MapPin size={13} color="#1e293b" />
          <Bell size={13} />
        </div>
      </div>
    </div>
  );
}

export function MyPicksScreen() {
  const tiles = [
    { tag: '#skatepark', h: 95, bg: 'linear-gradient(135deg, #cbd5e1, #94a3b8)' },
    { tag: '#seasides', h: 72, bg: 'linear-gradient(135deg, #e2e8f0, #64748b)' },
    { tag: '#beach', h: 112, bg: 'linear-gradient(135deg, #86efac, #38bdf8)' },
    { tag: '#beachskate', h: 126, bg: 'linear-gradient(135deg, #93c5fd, #475569)' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc' }}>
      <div
        style={{
          background: 'linear-gradient(135deg, #4528dc 0%, #7c4fe0 100%)',
          color: '#fff',
          padding: '24px 14px 10px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <Menu size={14} />
          <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>My Picks</span>
          <Bell size={14} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.62rem', opacity: 0.9 }}>
          <span style={{ borderBottom: '2px solid #fff', paddingBottom: 4 }}>Latest</span>
          <span style={{ opacity: 0.75 }}>Favorites</span>
        </div>
      </div>

      <div style={{ padding: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {tiles.map((t) => (
          <div key={t.tag} style={{ background: '#fff', borderRadius: 6, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ height: t.h, background: t.bg }} />
            <div style={{ padding: '5px 7px', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.52rem', color: '#475569' }}>
              <Star size={9} fill="#7c4fe0" color="#7c4fe0" />
              <span>{t.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActivityScreen() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ffffff' }}>
      <div
        style={{
          background: 'linear-gradient(155deg, #4528dc 0%, #7c4fe0 100%)',
          color: '#fff',
          padding: '24px 14px 18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <Menu size={14} />
          <span style={{ fontSize: '0.68rem', background: 'rgba(15,23,42,0.7)', padding: '3px 10px', borderRadius: 999 }}>
            28,34 km
          </span>
          <span style={{ fontSize: '0.6rem', opacity: 0.85 }}>100%</span>
        </div>
        <svg width="100%" height="84" viewBox="0 0 200 84" fill="none">
          <path d="M0 64 Q45 48 92 22 T200 58 L200 84 L0 84 Z" fill="rgba(255,255,255,0.16)" />
          <path d="M0 64 Q45 48 92 22 T200 58" stroke="#ffffff" strokeWidth="2" fill="none" />
          <circle cx="92" cy="22" r="4.5" fill="#ffffff" />
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.55rem', opacity: 0.75, marginTop: 4 }}>
          <span>8:00</span>
          <span>10:00</span>
          <span>12:00</span>
        </div>
      </div>

      {/* Calendar Bar */}
      <div style={{ background: '#1e293b', color: '#cbd5e1', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem' }}>
        <span>07</span>
        <span>08</span>
        <span>09</span>
        <span style={{ color: '#fff', fontWeight: 700 }}>10</span>
        <span>11</span>
        <span>12</span>
        <span>13</span>
      </div>

      {/* Circular Rings */}
      <div style={{ padding: '20px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {[
          { label: 'Active time', val: '2:56', unit: 'HOURS' },
          { label: 'Burn', val: '8,45', unit: 'CALORIES' },
        ].map((ring) => (
          <div
            key={ring.label}
            style={{
              borderRadius: 999,
              border: '3px solid #7c4fe0',
              aspectRatio: '1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: 8,
            }}
          >
            <span style={{ fontSize: '0.52rem', color: '#64748b' }}>{ring.label}</span>
            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1e293b' }}>{ring.val}</span>
            <span style={{ fontSize: '0.48rem', color: '#94a3b8' }}>{ring.unit}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', borderTop: '1px solid #f1f5f9', padding: '12px 10px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: '0.52rem', color: '#94a3b8' }}>Distance</div>
          <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#1e293b' }}>12,56 km</div>
        </div>
        <div>
          <div style={{ fontSize: '0.52rem', color: '#94a3b8' }}>Steps</div>
          <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#1e293b' }}>4.753</div>
        </div>
        <div>
          <div style={{ fontSize: '0.52rem', color: '#94a3b8' }}>Weight</div>
          <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#1e293b' }}>68,5 kg</div>
        </div>
      </div>
    </div>
  );
}

export function PhoneMockup({ children, floating = false, className = '' }) {
  return (
    <div
      className={`
        relative h-[480px] w-[235px]
        rounded-[38px] border-[8px] border-[#171717]
        bg-[#171717] p-[3px]
        shadow-[0_25px_60px_rgba(0,0,0,0.35)]
        ${floating ? 'animate-[float_4s_ease-in-out_infinite]' : ''}
        ${className}
      `}
    >
      {/* Phone Screen */}
      <div className="relative h-full w-full overflow-hidden rounded-[29px] bg-white">

        {/* Phone Notch */}
        <div className="absolute left-1/2 top-0 z-20 h-[17px] w-[85px] -translate-x-1/2 rounded-b-xl bg-[#171717]" />

        {children}
      </div>
    </div>
  );
}

