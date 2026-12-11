// @ts-nocheck
"use client";

import React, { useCallback } from 'react';
// @ts-ignore
import ReactFlow, { Background, Controls, Node, Edge } from '@xyflow/react';
// @ts-ignore
import '@xyflow/react/dist/style.css';

const initialNodes: Node[] = [
  { id: '1', position: { x: 250, y: 0 }, data: { label: 'React 基础' } },
  { id: '2', position: { x: 100, y: 100 }, data: { label: 'Hooks' } },
  { id: '3', position: { x: 400, y: 100 }, data: { label: '状态管理' } },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e1-3', source: '1', target: '3' },
];

export const DynamicGraph = ({ onNodeClick }: { onNodeClick: (label: string) => void }) => {
  const handleNodeClick = useCallback((_: any, node: Node) => {
    onNodeClick(node.data.label as string);
  }, [onNodeClick]);

  return (
    <div style={{ width: '100%', height: '500px' }}>
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        onNodeClick={handleNodeClick}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};