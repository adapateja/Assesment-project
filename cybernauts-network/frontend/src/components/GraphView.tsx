import React, { useCallback, useMemo } from 'react';

import ReactFlow, { Background, Controls, Node, Edge, MarkerType } from 'react-flow-renderer';
import { useStore } from 'frontend/src/content/Store;
import HighScoreNode from './CustomNodes/HighScoreNode';
import LowScoreNode from './CustomNodes/LowScoreNode';

const GraphView = () => {}
  const { graph } = useStore();

const nodes: Node[] = graph.users.map((u: any) => ({
  id: u.id,
  type: u.popularityScore > 50 ? 'highScore' : 'lowScore', // assign type
  data: { label: `${u.username} (${u.age})`, user: u },
  position: { x: Math.random() * 600, y: Math.random() * 400 },
}));

const nodeTypes = {
  highScore: HighScoreNode,
  lowScore: LowScoreNode,
};

return (
  <div style={{ width: '100%', height: '100vh' }}>
    <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes}>
      <Background />
      <Controls />
    </ReactFlow>
  </div>
);
};

export default GraphView;
