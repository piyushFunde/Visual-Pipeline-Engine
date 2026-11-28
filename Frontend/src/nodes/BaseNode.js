import { Handle, Position } from 'reactflow';
import { NodeHeader } from './NodeHeader';

export const BaseNode = ({
  id,
  label,
  category = 'default',
  icon: Icon,
  description = '',
  children,
  handles = [],
  values = {},
}) => {
  const runStatus = values?.runStatus;

  return (
    <div className={`vs-node vs-node--${category}${runStatus ? ` vs-node--${runStatus.toLowerCase()}` : ''}`}>
      <NodeHeader id={id} category={category} icon={Icon} title={label} runtimeMs={values?.runtimeMs} />

      {description && <p className="vs-node-desc">{description}</p>}

      <div className="vs-node-body nodrag">
        {children}
      </div>

      {handles.map((h, i) => {
        const isLeft = h.position === Position.Left;
        const rowClass = `vs-handle-row ${isLeft ? 'vs-handle-row--left' : 'vs-handle-row--right'}`;
        const labelText = h.label || h.id;
        return (
          <div key={`${id}-${h.id || i}`} className={rowClass} style={h.style}>
            {isLeft ? (
              <>
                {labelText && <span className="vs-handle-label">{labelText}</span>}
                <Handle type={h.type} position={h.position} id={h.id} className="vs-handle" />
              </>
            ) : (
              <>
                <Handle type={h.type} position={h.position} id={h.id} className="vs-handle" />
                {labelText && <span className="vs-handle-label">{labelText}</span>}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};
