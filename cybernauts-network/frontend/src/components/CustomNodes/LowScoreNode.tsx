import React from 'react';
import { Handle, Position } from 'react-flow-renderer';

interface LowScoreNodeProps {
  data: { label: string; user: any };
}

const LowScoreNode = ({ data }: LowScoreNodeProps) => {
  return (
    <div style={{
      padding: '10px 15px',
      backgroundColor: '#f44336',
      color: '#fff',
      borderRadius: '8px',
      border: '2px solid #d32f2f',
      minWidth: '120px',
      textAlign: 'center',
      fontWeight: 'bold',
    }}>
      {data.label}
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default LowScoreNode;
