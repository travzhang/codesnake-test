import { mockDagData, getPageFiles, getFileDependents } from './mockDagData.js';
import { getChangedFiles, isFileChanged } from './mockCoverageData.js';

/**
 * 分析变更文件对页面的影响
 * 从变更文件出发，向上查找所有依赖该文件的页面
 */
export const analyzeImpact = () => {
  const changedFiles = getChangedFiles();
  const affectedPages = new Set();
  const impactGraph = {};
  
  // 对每个变更文件进行分析
  changedFiles.forEach(changedFile => {
    // 查找所有受影响的页面和中间文件
    const { pages, graph } = findAffectedPages(changedFile);
    
    // 添加到结果集
    pages.forEach(page => affectedPages.add(page));
    
    // 合并到总影响图
    Object.assign(impactGraph, graph);
  });
  
  return {
    affectedPages: Array.from(affectedPages),
    impactGraph,
    changedFiles
  };
};

/**
 * 从指定文件出发，查找所有受影响的页面
 * @param {string} startFile - 开始分析的文件路径
 * @returns {Object} 包含受影响页面和影响图
 */
export const findAffectedPages = (startFile) => {
  const visited = new Set();
  const affectedPages = new Set();
  const impactGraph = {};
  const queue = [startFile];
  
  // BFS 向上查找所有依赖该文件的文件
  while (queue.length > 0) {
    const currentFile = queue.shift();
    
    if (visited.has(currentFile)) continue;
    visited.add(currentFile);
    
    // 获取依赖当前文件的所有文件
    const dependents = getFileDependents(currentFile);
    
    // 记录到影响图中
    impactGraph[currentFile] = {
      isChanged: isFileChanged(currentFile),
      dependents: dependents,
      type: mockDagData[currentFile]?.type || 'unknown'
    };
    
    dependents.forEach(dependent => {
      // 如果是页面文件，添加到受影响页面集合
      if (mockDagData[dependent]?.type === 'page') {
        affectedPages.add(dependent);
      }
      
      // 将依赖文件加入队列继续分析
      if (!visited.has(dependent)) {
        queue.push(dependent);
      }
    });
  }
  
  return {
    pages: Array.from(affectedPages),
    graph: impactGraph
  };
};

/**
 * 获取指定页面的完整依赖链路，包括变更的节点
 * @param {string} pagePath - 页面文件路径
 * @returns {Object} 包含节点和边的完整链路数据
 */
export const getPageDependencyChain = (pagePath) => {
  const nodes = new Map();
  const edges = [];
  const visited = new Set();
  const queue = [pagePath];
  
  // BFS 向下查找页面的所有依赖
  while (queue.length > 0) {
    const currentFile = queue.shift();
    
    if (visited.has(currentFile) || !mockDagData[currentFile]) continue;
    visited.add(currentFile);
    
    // 添加当前文件作为节点
    nodes.set(currentFile, {
      id: currentFile,
      label: getFileName(currentFile),
      type: mockDagData[currentFile].type,
      isChanged: isFileChanged(currentFile)
    });
    
    // 获取当前文件的所有依赖
    const dependencies = mockDagData[currentFile].dependencies;
    
    dependencies.forEach(dependency => {
        // 从当前文件指向它的依赖文件，这样更符合依赖关系的逻辑
        edges.push({
          source: currentFile,
          target: dependency
        });
        
        // 将依赖加入队列继续分析
        if (!visited.has(dependency)) {
          queue.push(dependency);
        }
      });
    }
  
  return {
    nodes: Array.from(nodes.values()),
    edges: edges
  };
};

/**
 * 从文件路径中提取文件名
 * @param {string} filePath - 文件路径
 * @returns {string} 文件名
 */
export const getFileName = (filePath) => {
  return filePath.split('/').pop();
};

/**
 * 获取变更影响统计信息
 * @returns {Object} 统计信息
 */
export const getImpactStatistics = () => {
  const { affectedPages, changedFiles } = analyzeImpact();
  const totalPages = getPageFiles().length;
  const impactPercentage = (affectedPages.length / totalPages * 100).toFixed(1);
  
  return {
    changedFilesCount: changedFiles.length,
    affectedPagesCount: affectedPages.length,
    totalPagesCount: totalPages,
    impactPercentage: parseFloat(impactPercentage)
  };
};