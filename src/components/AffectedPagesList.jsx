import React from 'react';
import { getFileName } from '../data/impactAnalysis';

const AffectedPagesList = ({ affectedPages, onPageSelect, selectedPage }) => {
  if (!affectedPages || affectedPages.length === 0) {
    return (
      <div className="affected-pages-container">
        <h3>受影响的页面</h3>
        <p className="no-impact">没有检测到受影响的页面</p>
      </div>
    );
  }

  return (
    <div className="affected-pages-container">
      <h3>受影响的页面 ({affectedPages.length})</h3>
      <div className="pages-list">
        {affectedPages.map((page) => (
          <div
            key={page}
            className={`page-item ${selectedPage === page ? 'selected' : ''}`}
            onClick={() => onPageSelect(page)}
          >
            <div className="page-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path 
                  d="M3 5v14h18V5H3zm16 12H5V7h14v10z" 
                  fill={selectedPage === page ? '#1976d2' : '#666'}
                />
                <path 
                  d="M8 9h8M8 12h8M8 15h5" 
                  stroke={selectedPage === page ? '#1976d2' : '#999'}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="page-info">
              <div className="page-name">{getFileName(page)}</div>
              <div className="page-path">{page}</div>
            </div>
            <div className="arrow-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path 
                  d="M9 18l6-6-6-6" 
                  stroke={selectedPage === page ? '#1976d2' : '#999'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AffectedPagesList;