import React, { useEffect, useMemo } from 'react';
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';
import { getPageDependencyChain } from '../data/impactAnalysis';

// 自定义节点组件
const CustomNode = ({ data }) => {
  // 根据文件类型和是否变更设置样式
  const getNodeStyle = () => {
    const baseStyle = {
      padding: '10px',
      borderRadius: '8px',
      fontWeight: '500',
      fontSize: '12px',
      textAlign: 'center',
      minWidth: '100px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    };

    // 文件类型样式
    const typeStyles = {
      page: { ...baseStyle, backgroundColor: '#e3f2fd' },
      component: { ...baseStyle, backgroundColor: '#e8f5e9' },
      helper: { ...baseStyle, backgroundColor: '#fff3e0' },
      utility: { ...baseStyle, backgroundColor: '#f3e5f5' },
      unknown: { ...baseStyle, backgroundColor: '#f5f5f5' },
    };

    // 变更文件样式增强
    if (data.isChanged) {
      return {
        ...typeStyles[data.type] || typeStyles.unknown,
        border: '2px solid #f44336',
        boxShadow: '0 0 10px rgba(244, 67, 54, 0.3)',
        animation: 'pulse 2s infinite',
      };
    }

    return typeStyles[data.type] || typeStyles.unknown;
  };

  return (
    <div style={getNodeStyle()}>
      <div>{data.label}</div>
      {data.isChanged && (
        <div style={{ fontSize: '10px', color: '#f44336', marginTop: '2px' }}>
          变更
        </div>
      )}
    </div>
  );
};

const ImpactVisualizer = ({ selectedPage }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // 当选择的页面改变时，更新图表数据
  useEffect(() => {
    if (!selectedPage) return;

    const chainData = getPageDependencyChain(selectedPage);
    
    // 转换为React Flow需要的节点格式
    const flowNodes = chainData.nodes.map((node, index) => ({
      id: node.id,
      data: node,
      position: {
        // 简单布局 - 实际应用中可能需要更复杂的布局算法
        x: (index % 4) * 200,
        y: Math.floor(index / 4) * 120
      },
      type: 'custom'
    }));

    // 转换为React Flow需要的边格式
    const flowEdges = chainData.edges.map((edge, index) => ({
      id: `edge-${index}`,
      source: edge.source,
      target: edge.target,
      type: 'default',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        width: 15,
        height: 15
      },
      // 对于变更相关的边使用不同颜色
      style: {
        stroke: chainData.nodes.find(n => n.id === edge.source)?.isChanged 
          ? '#f44336' 
          : '#999'
      }
    }));

    setNodes(flowNodes);
    setEdges(flowEdges);
  }, [selectedPage]);

  // 节点类型映射
  const nodeTypes = useMemo(() => ({
    custom: CustomNode
  }), []);

  if (!selectedPage) {
    return <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
      请选择一个页面查看其依赖链路
    </div>;
  }

  return (
    <div style={{ width: '100%', height: '600px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background variant="dots" gap={12} size={1} />
      </ReactFlow>
    </div>
  );
};

export default ImpactVisualizer;