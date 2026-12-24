import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs({ items = [], tone = 'light' }) {
  if (!items.length) return null;
  const textClass = tone === 'dark' ? 'text-ivory-50/70' : 'text-navy-950/60';
  const activeClass = tone === 'dark' ? 'text-champagne-300' : 'text-navy-950 font-medium';
  const hoverClass = tone === 'dark' ? 'hover:text-ivory-50' : 'hover:text-navy-950';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs ${textClass}`}>
      <Link to="/" className={`inline-flex items-center gap-1 transition-colors ${hoverClass}`}>
        <Home className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            {isLast || !item.to ? (
              <span className={activeClass} aria-current={isLast ? 'page' : undefined}>
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className={`transition-colors ${hoverClass}`}>
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
