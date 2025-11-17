import React, { useState, useEffect } from 'react';
import { analyzeImpact, getImpactStatistics } from '../data/impactAnalysis';
import AffectedPagesList from './AffectedPagesList';
import ImpactVisualizer from './ImpactVisualizer';
import ImpactStatistics from './ImpactStatistics';

const ImpactAnalysisContainer = () => {
  const [impactData, setImpactData] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [selectedPage, setSelectedPage] = useState(null);

  // 初始化时分析变更影响
  useEffect(() => {
    const data = analyzeImpact();
    setImpactData(data);
    
    const stats = getImpactStatistics();
    setStatistics(stats);
    
    // 默认选择第一个受影响的页面
    if (data.affectedPages.length > 0) {
      setSelectedPage(data.affectedPages[0]);
    }
  }, []);

  if (!impactData) {
    return <div className="loading">正在分析变更影响...</div>;
  }

  return (
    <div className="impact-analysis-container">
      <header className="impact-header">
        <h2>代码变更影响分析</h2>
        <p>直观查看代码变更所影响的页面及其引用链路</p>
      </header>

      <ImpactStatistics statistics={statistics} />

      <div className="main-content">
        <div className="sidebar">
          <AffectedPagesList
            affectedPages={impactData.affectedPages}
            selectedPage={selectedPage}
            onPageSelect={setSelectedPage}
          />
          
          {impactData.changedFiles.length > 0 && (
            <div className="changed-files-section">
              <h3>变更的文件 ({impactData.changedFiles.length})</h3>
              <div className="changed-files-list">
                {impactData.changedFiles.map((file) => (
                  <div key={file} className="changed-file-item">
                    <div className="file-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path 
                          d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" 
                          fill="#f44336"
                          fillOpacity="0.1"
                        />
                        <path 
                          d="M14 2v6h6M16 13H8M16 17H8M10 9H8"
                          stroke="#f44336"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="file-name">{file}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="visualization-area">
          <div className="visualization-header">
            <h3>依赖链路可视化</h3>
            {selectedPage && (
              <div className="selected-page-info">
                当前查看: <span>{selectedPage}</span>
              </div>
            )}
          </div>
          <ImpactVisualizer selectedPage={selectedPage} />
        </div>
      </div>
    </div>
  );
};

export default ImpactAnalysisContainer;