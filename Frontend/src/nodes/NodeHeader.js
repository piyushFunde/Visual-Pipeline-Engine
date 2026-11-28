import { Copy, X } from 'lucide-react';
import { useStore } from '../store';

export function NodeHeader({ id, category, icon: Icon, title, runtimeMs }) {
  const removeNode = useStore((s) => s.removeNode);
  const duplicateNode = useStore((s) => s.duplicateNode);

  return (
    <div className={`vs-node-header vs-node-header--${category}`}>
      <div className="vs-node-header-left">
        {Icon && <span className="vs-node-icon"><Icon size={14} /></span>}
        <span className="vs-node-title">{title}</span>
        <span className="vs-node-id-chip">{id}</span>
      </div>
      <div className="vs-node-header-actions">
        {runtimeMs != null && (
          <span className="vs-runtime-chip" title="Last step duration">
            {runtimeMs}ms
          </span>
        )}
        <button
          type="button"
          className="vs-node-action nodrag"
          aria-label="Duplicate node"
          title="Duplicate node"
          onClick={() => duplicateNode(id)}
        >
          <Copy size={12} />
        </button>
        <button
          type="button"
          className="vs-node-action vs-node-action--delete nodrag"
          aria-label="Delete node"
          title="Delete node"
          onClick={() => removeNode(id)}
        >
          <X size={13} />
        </button>
      </div>
    </div>
  );
}
