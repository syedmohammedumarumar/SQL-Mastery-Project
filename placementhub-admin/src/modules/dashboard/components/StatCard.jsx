import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './StatCard.css';

export const StatCard = ({
  label,
  value,
  icon,
  iconBg = 'var(--primary-light)',
  iconColor = 'var(--primary)',
  accentColor = 'var(--primary)',
  trend,         // e.g.  "+12% from last month"
  trendType = 'up', // 'up' | 'down' | 'neutral'
  suffix = '',
}) => {
  const TrendIcon =
    trendType === 'up' ? TrendingUp :
    trendType === 'down' ? TrendingDown : Minus;

  const trendClass =
    trendType === 'up' ? 'stat-trend-up' :
    trendType === 'down' ? 'stat-trend-down' : 'stat-trend-neutral';

  return (
    <div className="stat-card animate-fade-in">
      <div className="stat-card-accent" style={{ backgroundColor: accentColor }} />

      <div className="stat-card-header">
        <span className="stat-card-label">{label}</span>
        {icon && (
          <div className="stat-card-icon" style={{ backgroundColor: iconBg, color: iconColor }}>
            {icon}
          </div>
        )}
      </div>

      <div className="stat-card-value">
        {value}{suffix}
      </div>

      {trend && (
        <div className={`stat-card-footer ${trendClass}`}>
          <TrendIcon size={14} />
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
