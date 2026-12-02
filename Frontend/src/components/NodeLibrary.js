import { useState } from 'react';
import {
  Database,
  GitBranch,
  Globe,
  LogIn,
  LogOut,
  Search,
  Sparkles,
  Timer,
  Type,
  Webhook,
} from 'lucide-react';

const CATEGORIES = [
  {
    id: 'inputs',
    label: 'Inputs & Triggers',
    nodes: [
      { type: 'customInput', label: 'Input', icon: LogIn, subtitle: 'Pass data into your workflow', color: '#10b981' },
      { type: 'webhook', label: 'Webhook', icon: Webhook, subtitle: 'Listen for incoming events', color: '#10b981' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Models',
    nodes: [
      { type: 'llm', label: 'LLM', icon: Sparkles, subtitle: 'Generate using a language model', color: '#8b5cf6' },
      { type: 'text', label: 'Text', icon: Type, subtitle: 'Static or dynamic text template', color: '#0ea5e9' },
    ],
  },
  {
    id: 'logic',
    label: 'Logic & Control',
    nodes: [
      { type: 'condition', label: 'Condition', icon: GitBranch, subtitle: 'Branch with an expression', color: '#f59e0b' },
      { type: 'timer', label: 'Timer', icon: Timer, subtitle: 'Delay execution', color: '#f59e0b' },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations & Data',
    nodes: [
      { type: 'api', label: 'API Request', icon: Globe, subtitle: 'Call an external HTTP endpoint', color: '#3b82f6' },
      { type: 'database', label: 'Database', icon: Database, subtitle: 'Read or write to a collection', color: '#14b8a6' },
    ],
  },
  {
    id: 'outputs',
    label: 'Outputs',
    nodes: [
      { type: 'customOutput', label: 'Output', icon: LogOut, subtitle: 'Return data from your workflow', color: '#f43f5e' },
    ],
  },
];

export function NodeLibrary({ onAdd }) {
  const [category, setCategory] = useState('start');
  const [search, setSearch] = useState('');
  const allNodes = CATEGORIES.flatMap((group) => group.nodes);
  const groups = [
    { id: 'start', label: 'Start', nodes: allNodes.filter((node) => ['customInput', 'customOutput', 'text'].includes(node.type)) },
    ...CATEGORIES.filter((group) => !['inputs', 'outputs'].includes(group.id)),
    { id: 'triggers', label: 'Triggers', nodes: allNodes.filter((node) => node.type === 'webhook') },
  ];
  const query = search.trim().toLowerCase();
  const visible = query ? allNodes.filter((node) => (node.label + node.subtitle).toLowerCase().includes(query))
    : groups.find((group) => group.id === category).nodes;
  return (
    <section className="node-shelf" aria-label="Node library">
      <div className="node-shelf__navigation">
        <label className="node-shelf__search"><Search size={16} />
          <input type="search" aria-label="Search nodes" placeholder="Search nodes" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <div className="node-shelf__categories" role="tablist" aria-label="Node categories">
          {groups.map((group) => <button key={group.id} type="button" role="tab" aria-selected={category === group.id && !query}
            onClick={() => { setCategory(group.id); setSearch(''); }}>{group.label}</button>)}
        </div>
      </div>
      <div className="node-shelf__items">
        {visible.map(({ type, label, icon: Icon }) => (
          <button key={type} type="button" className="node-shelf__node" draggable aria-label={`Add ${label} node`}
            onClick={() => onAdd(type)} onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', type);
              event.dataTransfer.effectAllowed = 'move';
            }}><Icon size={21} /><span>{label}</span></button>
        ))}
        {!visible.length && <p>No matching nodes</p>}
      </div>
    </section>
  );
}
