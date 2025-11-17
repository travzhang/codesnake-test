import React from 'react';

const ImpactStatistics = ({ statistics }) => {
  if (!statistics) {
    return null;
  }

  const { 
    changedFilesCount, 
    affectedPagesCount, 
    totalPagesCount, 
    impactPercentage 
  } = statistics;

  return (
    <div className="impact-statistics">
      <h3>变更影响统计</h3>
      <div className="statistics-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path 
                d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" 
                fill="#f44336"
                fillOpacity="0.1"
              />
              <path 
                d="M14 9v2m0 4h.01M16 16v-5.5a2.5 2.5 0 00-5 0V16m-2 0h8"
                stroke="#f44336"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-value">{changedFilesCount}</div>
            <div className="stat-label">变更文件</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path 
                d="M18 8a2 2 0 00-2-2h-4a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2V8z" 
                fill="#ff9800"
                fillOpacity="0.1"
              />
              <path 
                d="M8 12h.01M12 12h.01M16 12h.01"
                stroke="#ff9800"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-value">{affectedPagesCount}</div>
            <div className="stat-label">受影响页面</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path 
                d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" 
                fill="#4caf50"
                fillOpacity="0.1"
              />
              <path 
                d="M9 22V12h6v10"
                stroke="#4caf50"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-value">{totalPagesCount}</div>
            <div className="stat-label">总页面数</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path 
                d="M12 2a10 10 0 100 20 10 10 0 000-20z" 
                fill="#2196f3"
                fillOpacity="0.1"
              />
              <path 
                d="M12 6v6l4 2"
                stroke="#2196f3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-value">{impactPercentage}%</div>
            <div className="stat-label">影响比例</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactStatistics;