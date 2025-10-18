import React from 'react';
import { Handle, Position } from 'react-flow-renderer';

interface HighScoreNodeProps {
  data: { label: string; user: any };
}

const HighScoreNode = ({ data }: HighScoreNodeProps) => {
  return (
    <div style={{
      padding: '10px 15px',
      backgroundColor: '#4caf50',
      color: '#fff',
      borderRadius: '8px',
      border: '2px solid #388e3c',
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

export default HighScoreNode;
