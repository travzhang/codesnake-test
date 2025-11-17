// 模拟DAG关系数据 - 表示页面引用文件的关系
export const mockDagData = {
  // 页面文件
  'pages/list.tsx': {
    id: 'pages/list.tsx',
    type: 'page',
    dependencies: ['components/ListTable.tsx', 'helpers/add.ts', 'utils/format.ts']
  },
  'pages/detail.tsx': {
    id: 'pages/detail.tsx',
    type: 'page',
    dependencies: ['components/DetailCard.tsx', 'helpers/fetchData.ts']
  },
  'pages/dashboard.tsx': {
    id: 'pages/dashboard.tsx',
    type: 'page',
    dependencies: ['components/Chart.tsx', 'helpers/statistics.ts', 'utils/format.ts']
  },
  
  // 组件文件
  'components/ListTable.tsx': {
    id: 'components/ListTable.tsx',
    type: 'component',
    dependencies: ['components/TableRow.tsx', 'utils/sort.ts']
  },
  'components/DetailCard.tsx': {
    id: 'components/DetailCard.tsx',
    type: 'component',
    dependencies: ['components/StatusBadge.tsx']
  },
  'components/Chart.tsx': {
    id: 'components/Chart.tsx',
    type: 'component',
    dependencies: ['utils/chartConfig.ts']
  },
  'components/TableRow.tsx': {
    id: 'components/TableRow.tsx',
    type: 'component',
    dependencies: ['helpers/formatDate.ts']
  },
  'components/StatusBadge.tsx': {
    id: 'components/StatusBadge.tsx',
    type: 'component',
    dependencies: ['utils/statusUtils.ts']
  },
  
  // 工具函数文件
  'helpers/add.ts': {
    id: 'helpers/add.ts',
    type: 'helper',
    dependencies: ['utils/math.ts']
  },
  'helpers/fetchData.ts': {
    id: 'helpers/fetchData.ts',
    type: 'helper',
    dependencies: ['utils/network.ts']
  },
  'helpers/statistics.ts': {
    id: 'helpers/statistics.ts',
    type: 'helper',
    dependencies: ['helpers/add.ts', 'utils/array.ts']
  },
  'helpers/formatDate.ts': {
    id: 'helpers/formatDate.ts',
    type: 'helper',
    dependencies: []
  },
  
  // 工具类文件
  'utils/format.ts': {
    id: 'utils/format.ts',
    type: 'utility',
    dependencies: []
  },
  'utils/sort.ts': {
    id: 'utils/sort.ts',
    type: 'utility',
    dependencies: []
  },
  'utils/chartConfig.ts': {
    id: 'utils/chartConfig.ts',
    type: 'utility',
    dependencies: []
  },
  'utils/statusUtils.ts': {
    id: 'utils/statusUtils.ts',
    type: 'utility',
    dependencies: []
  },
  'utils/math.ts': {
    id: 'utils/math.ts',
    type: 'utility',
    dependencies: []
  },
  'utils/network.ts': {
    id: 'utils/network.ts',
    type: 'utility',
    dependencies: []
  },
  'utils/array.ts': {
    id: 'utils/array.ts',
    type: 'utility',
    dependencies: []
  }
};

// 获取所有页面文件
export const getPageFiles = () => {
  return Object.values(mockDagData)
    .filter(file => file.type === 'page')
    .map(file => file.id);
};

// 获取文件的依赖
export const getFileDependencies = (fileId) => {
  return mockDagData[fileId]?.dependencies || [];
};

// 获取依赖该文件的所有文件（反向依赖）
export const getFileDependents = (fileId) => {
  return Object.keys(mockDagData).filter(id => 
    mockDagData[id].dependencies.includes(fileId)
  );
};