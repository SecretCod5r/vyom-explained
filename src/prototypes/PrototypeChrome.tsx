import React, { useEffect, useState } from 'react';

export type ProtoRoute = 'hub' | 'proto1' | 'proto2' | 'proto3' | 'v1';

interface PrototypeChromeProps {
  active: ProtoRoute;
  onNavigate: (route: ProtoRoute) => void;
  theme?: 'dark' | 'light';
}

export const PrototypeChrome: React.FC<PrototypeChromeProps> = ({
  active,
  onNavigate,
  theme = 'dark',
}) => {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [active]);

  const items: { id: ProtoRoute; label: string; short: string }[] = [
    { id: 'hub', label: 'Hub', short: 'Hub' },
    { id: 'proto1', label: '01 · Kinetic Type', short: '01' },
    { id: 'proto2', label: '02 · Spatial WebGL', short: '02' },
    { id: 'proto3', label: '03 · Broadcast Cut', short: '03' },
  ];

  return (
    <nav
      aria-label="Controlled Madness Prototype Switcher"
      className={`proto-dock proto-dock--${theme} no-print`}
    >
      <span className="proto-dock-tag">CONTROLLED MADNESS</span>
      <div className="proto-dock-links">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active === item.id ? 'page' : undefined}
            className={`proto-dock-btn ${active === item.id ? 'is-active' : ''}`}
          >
            <span className="proto-label-full">{item.label}</span>
            <span className="proto-label-short">{item.short}</span>
          </button>
        ))}
      </div>
      <span className="proto-dock-pct" aria-label="Scroll progress">
        {scrollPct.toString().padStart(2, '0')}%
      </span>

      <style>{`
        .proto-dock {
          position: fixed;
          bottom: 16px;
          left: 20px;
          z-index: 120;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 7px 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(12, 12, 14, 0.86);
          color: #F5F2EB;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);
        }
        .proto-dock--light {
          background: rgba(247, 245, 238, 0.9);
          color: #111113;
          border-color: rgba(17, 17, 19, 0.2);
        }
        .proto-dock-tag {
          font-size: 0.64rem;
          letter-spacing: 0.1em;
          opacity: 0.65;
          padding-inline: 4px;
        }
        .proto-dock-links {
          display: flex;
          gap: 4px;
        }
        .proto-dock-btn {
          appearance: none;
          background: transparent;
          border: 1px solid transparent;
          color: inherit;
          font: inherit;
          padding: 6px 10px;
          cursor: pointer;
          opacity: 0.76;
          transition: opacity 140ms ease, background-color 140ms ease;
        }
        .proto-dock-btn:hover {
          opacity: 1;
          background: rgba(255, 255, 255, 0.08);
        }
        .proto-dock--light .proto-dock-btn:hover {
          background: rgba(17, 17, 19, 0.08);
        }
        .proto-dock-btn.is-active {
          opacity: 1;
          background: #D9FF3E;
          color: #0B0B0C;
          font-weight: 700;
        }
        .proto-dock-pct {
          padding-left: 6px;
          border-left: 1px solid currentColor;
          opacity: 0.7;
          min-width: 34px;
          text-align: right;
        }
        .proto-label-short {
          display: none;
        }
        @media (max-width: 720px) {
          .proto-dock {
            left: 12px;
            bottom: 12px;
            gap: 6px;
            padding: 6px 8px;
          }
          .proto-dock-tag,
          .proto-label-full {
            display: none;
          }
          .proto-label-short {
            display: inline;
          }
        }
      `}</style>
    </nav>
  );
};
