// 模拟istanbuljs覆盖率数据 - 标记变更的文件
export const mockCoverageData = {
  'pages/list.tsx': {
    path: 'pages/list.tsx',
    isChanged: false,
    coverage: 0.85,
    lines: 120,
    branches: 40
  },
  'pages/detail.tsx': {
    path: 'pages/detail.tsx',
    isChanged: false,
    coverage: 0.92,
    lines: 85,
    branches: 25
  },
  'pages/dashboard.tsx': {
    path: 'pages/dashboard.tsx',
    isChanged: false,
    coverage: 0.78,
    lines: 150,
    branches: 55
  },
  'components/ListTable.tsx': {
    path: 'components/ListTable.tsx',
    isChanged: false,
    coverage: 0.90,
    lines: 65,
    branches: 15
  },
  'components/DetailCard.tsx': {
    path: 'components/DetailCard.tsx',
    isChanged: false,
    coverage: 0.88,
    lines: 45,
    branches: 10
  },
  'components/Chart.tsx': {
    path: 'components/Chart.tsx',
    isChanged: false,
    coverage: 0.82,
    lines: 75,
    branches: 20
  },
  'components/TableRow.tsx': {
    path: 'components/TableRow.tsx',
    isChanged: true,  // 标记为变更文件
    coverage: 0.95,
    lines: 35,
    branches: 8
  },
  'components/StatusBadge.tsx': {
    path: 'components/StatusBadge.tsx',
    isChanged: false,
    coverage: 1.0,
    lines: 25,
    branches: 5
  },
  'helpers/add.ts': {
    path: 'helpers/add.ts',
    isChanged: true,  // 标记为变更文件
    coverage: 0.98,
    lines: 40,
    branches: 12
  },
  'helpers/fetchData.ts': {
    path: 'helpers/fetchData.ts',
    isChanged: false,
    coverage: 0.85,
    lines: 55,
    branches: 18
  },
  'helpers/statistics.ts': {
    path: 'helpers/statistics.ts',
    isChanged: false,
    coverage: 0.80,
    lines: 70,
    branches: 22
  },
  'helpers/formatDate.ts': {
    path: 'helpers/formatDate.ts',
    isChanged: false,
    coverage: 0.97,
    lines: 30,
    branches: 6
  },
  'utils/format.ts': {
    path: 'utils/format.ts',
    isChanged: true,  // 标记为变更文件
    coverage: 0.94,
    lines: 60,
    branches: 16
  },
  'utils/sort.ts': {
    path: 'utils/sort.ts',
    isChanged: false,
    coverage: 0.99,
    lines: 45,
    branches: 14
  },
  'utils/chartConfig.ts': {
    path: 'utils/chartConfig.ts',
    isChanged: false,
    coverage: 0.88,
    lines: 50,
    branches: 11
  },
  'utils/statusUtils.ts': {
    path: 'utils/statusUtils.ts',
    isChanged: false,
    coverage: 0.96,
    lines: 35,
    branches: 7
  },
  'utils/math.ts': {
    path: 'utils/math.ts',
    isChanged: false,
    coverage: 1.0,
    lines: 25,
    branches: 8
  },
  'utils/network.ts': {
    path: 'utils/network.ts',
    isChanged: false,
    coverage: 0.82,
    lines: 65,
    branches: 20
  },
  'utils/array.ts': {
    path: 'utils/array.ts',
    isChanged: false,
    coverage: 0.93,
    lines: 55,
    branches: 15
  }
};

// 获取所有变更的文件
export const getChangedFiles = () => {
  return Object.values(mockCoverageData)
    .filter(file => file.isChanged)
    .map(file => file.path);
};

// 检查文件是否变更
export const isFileChanged = (filePath) => {
  return mockCoverageData[filePath]?.isChanged || false;
};

// 获取文件的覆盖率信息
export const getFileCoverageInfo = (filePath) => {
  return mockCoverageData[filePath] || null;
};