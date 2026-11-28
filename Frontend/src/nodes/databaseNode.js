import { Position, Handle } from 'reactflow';
import { Database } from 'lucide-react';
import { useStore } from '../store';
import { NodeHeader } from './NodeHeader';

export function DatabaseNode({ id, data }) {
  const update = useStore((s) => s.updateNodeField);
  const runStatus = data?.runStatus;
  return (
    <div className={`vs-node vs-node--database${runStatus ? ` vs-node--${runStatus.toLowerCase()}` : ''}`}>
      <NodeHeader id={id} category="database" icon={Database} title="Database" runtimeMs={data?.runtimeMs} />

      <p className="vs-node-desc">Read from or write to a database collection.</p>

      <div className="vs-node-body nodrag">
        <div className="vs-field-row">
          <label className="vs-label">Action <span className="vs-badge">Dropdown</span></label>
          <div className="vs-select-wrap">
            <select className="vs-select nodrag" value={data?.action ?? 'Read'} onChange={(e) => update(id, 'action', e.target.value)}>
              {['Read', 'Write', 'Update', 'Delete'].map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>
        </div>
        <div className="vs-field-row">
          <label className="vs-label">Collection</label>
          <input className="vs-input nodrag" type="text" value={data?.collection ?? ''} onChange={(e) => update(id, 'collection', e.target.value)} placeholder="users" />
        </div>
        <div className="vs-field-row">
          <label className="vs-label">Query / Filter</label>
          <input className="vs-input nodrag" type="text" value={data?.query ?? ''} onChange={(e) => update(id, 'query', e.target.value)} placeholder='{"id": "{{id}}"}' />
        </div>
      </div>

      <div className="vs-handle-row vs-handle-row--left" style={{ top: '50%' }}>
        <span className="vs-handle-label">trigger</span>
        <Handle type="target" position={Position.Left} id="trigger" className="vs-handle" />
      </div>
      <div className="vs-handle-row vs-handle-row--right" style={{ top: '38%' }}>
        <Handle type="source" position={Position.Right} id="result" className="vs-handle" />
        <span className="vs-handle-label">result</span>
      </div>
      <div className="vs-handle-row vs-handle-row--right" style={{ top: '65%' }}>
        <Handle type="source" position={Position.Right} id="error" className="vs-handle vs-handle--false" />
        <span className="vs-handle-label vs-handle-label--false">error</span>
      </div>
    </div>
  );
}
