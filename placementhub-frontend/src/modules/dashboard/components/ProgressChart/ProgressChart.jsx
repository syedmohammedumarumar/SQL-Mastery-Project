import React from 'react';
import { TrendingUp } from 'lucide-react';
import './ProgressChart.css';

const ProgressChart = ({ trendData }) => {
  // Fallback preparation scores
  const defaultData = [
    { label: 'W1', score: 45 },
    { label: 'W2', score: 55 },
    { label: 'W3', score: 62 },
    { label: 'W4', score: 70 },
    { label: 'W5', score: 68 },
    { label: 'W6', score: 75 }
  ];

  const data = trendData || defaultData;

  // SVG parameters
  const width = 500;
  const height = 180;
  const padding = 30;

  // Calculate coordinates
  const points = data.map((d, index) => {
    const x = padding + (index * (width - 2 * padding)) / (data.length - 1);
    const y = height - padding - (d.score * (height - 2 * padding)) / 100;
    return { x, y, score: d.score, label: d.label };
  });

  // Create path string
  const pathD = points.reduce((acc, p, index) => {
    return index === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  // Create area fill string (goes down to baseline)
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className="progress-chart-card">
      <div className="card-header-with-icon">
        <TrendingUp className="card-header-icon" size={20} />
        <h3 className="card-title-text">Preparation Trend</h3>
        <span className="chart-stat">+18% this month</span>
      </div>

      <div className="chart-wrapper">
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
          {/* Grids / Guidelines */}
          {[25, 50, 75, 100].map((level) => {
            const y = height - padding - (level * (height - 2 * padding)) / 100;
            return (
              <g key={level}>
                <line
                  x1={padding}
                  y1={y}
                  x2={width - padding}
                  y2={y}
                  stroke="var(--border-color)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding - 8}
                  y={y + 4}
                  fill="var(--text-muted)"
                  fontSize="10"
                  textAnchor="end"
                  fontWeight="600"
                >
                  {level}%
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path
            d={areaD}
            fill="url(#chartGrad)"
            opacity="0.15"
          />

          {/* Path Line */}
          <path
            d={pathD}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Nodes */}
          {points.map((p, index) => (
            <g key={index} className="chart-node-group">
              <circle
                cx={p.x}
                cy={p.y}
                r="5"
                fill="var(--bg-primary)"
                stroke="var(--primary)"
                strokeWidth="2.5"
              />
              <circle
                cx={p.x}
                cy={p.y}
                r="10"
                fill="var(--primary)"
                opacity="0"
                className="chart-hover-ring"
              />
              <text
                x={p.x}
                y={p.y - 12}
                fill="var(--text-primary)"
                fontSize="10"
                fontWeight="700"
                textAnchor="middle"
                className="chart-node-val"
              >
                {p.score}%
              </text>
            </g>
          ))}

          {/* X Axis Labels */}
          {points.map((p, index) => (
            <text
              key={index}
              x={p.x}
              y={height - 8}
              fill="var(--text-muted)"
              fontSize="11"
              fontWeight="600"
              textAnchor="middle"
            >
              {p.label}
            </text>
          ))}

          {/* Gradients */}
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default ProgressChart;
