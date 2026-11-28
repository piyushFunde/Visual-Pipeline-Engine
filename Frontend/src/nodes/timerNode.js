import { Position, Handle } from 'reactflow';
import { Timer } from 'lucide-react';
import { useStore } from '../store';
import { NodeHeader } from './NodeHeader';

export function TimerNode({ id, data }) {
  const update = useStore((s) => s.updateNodeField);
  const runStatus = data?.runStatus;
  return (
    <div className={`vs-node vs-node--timer${runStatus ? ` vs-node--${runStatus.toLowerCase()}` : ''}`}>
      <NodeHeader id={id} category="timer" icon={Timer} title="Timer" runtimeMs={data?.runtimeMs} />

      <p className="vs-node-desc">Delay execution by a selected duration.</p>

      <div className="vs-node-body nodrag">
        <div className="vs-field-row">
          <label className="vs-label">Delay (ms)</label>
          <input className="vs-input nodrag" type="number" value={data?.delay ?? 1000} onChange={(e) => update(id, 'delay', e.target.value)} placeholder="1000" />
        </div>
      </div>

      <div className="vs-handle-row vs-handle-row--left" style={{ top: '50%' }}>
        <span className="vs-handle-label">start</span>
        <Handle type="target" position={Position.Left} id="start" className="vs-handle" />
      </div>
      <div className="vs-handle-row vs-handle-row--right" style={{ top: '50%' }}>
        <Handle type="source" position={Position.Right} id="done" className="vs-handle" />
        <span className="vs-handle-label">done</span>
      </div>
    </div>
  );
}
