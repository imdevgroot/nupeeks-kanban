'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { SWIMLANES, COLUMNS, PRIORITY_CONFIG, ASSIGNEE_CONFIG } from '../data/boards';

// ─── Card Modal ───────────────────────────────────────────────────────────────
function CardModal({ card, onClose, onSave }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...card });

  function handleSave() {
    onSave(form);
    setEditing(false);
  }

  const col = COLUMNS.find(c => c.id === card.column);
  const lane = SWIMLANES.find(l => l.id === card.swimlane);
  const prio = PRIORITY_CONFIG[card.priority] || {};
  const asgn = ASSIGNEE_CONFIG[card.assignee] || {};

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#1a1a1a', borderRadius: '12px', width: '100%', maxWidth: '560px', border: '1px solid #2a2a2a', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #2a2a2a', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            {editing ? (
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} style={{ width: '100%', background: '#252525', border: '1px solid #3a3a3a', borderRadius: '6px', padding: '0.5rem 0.75rem', color: '#fff', fontSize: '1.1rem', fontWeight: 700 }} />
            ) : (
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{card.title}</h2>
            )}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem', flexWrap: 'wrap' }}>
              <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 700, background: prio.bg, color: prio.color }}>{card.priority}</span>
              <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 700, background: asgn.bg, color: asgn.color }}>{card.assignee}</span>
              <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', background: 'rgba(255,255,255,0.07)', color: '#9ca3af' }}>{lane?.label}</span>
              <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', background: col?.bg, color: col?.color }}>{col?.label}</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', fontSize: '1.3rem', lineHeight: 1, padding: '0.2rem' }}>✕</button>
        </div>
        {/* Body */}
        <div style={{ padding: '1.25rem 1.5rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>Description</div>
            {editing ? (
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} style={{ width: '100%', background: '#252525', border: '1px solid #3a3a3a', borderRadius: '6px', padding: '0.5rem 0.75rem', color: '#e5e7eb', fontSize: '0.9rem', resize: 'vertical', boxSizing: 'border-box' }} />
            ) : (
              <p style={{ margin: 0, color: '#d1d5db', fontSize: '0.9rem', lineHeight: 1.6 }}>{card.description}</p>
            )}
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>Notes</div>
            {editing ? (
              <textarea value={form.notes || ''} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} rows={4} style={{ width: '100%', background: '#252525', border: '1px solid #3a3a3a', borderRadius: '6px', padding: '0.5rem 0.75rem', color: '#e5e7eb', fontSize: '0.9rem', resize: 'vertical', boxSizing: 'border-box' }} />
            ) : (
              <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.875rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{card.notes || 'No notes yet.'}</p>
            )}
          </div>
          {editing && (
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {['Barry', 'Dev', 'Auto'].map(a => (
                <button key={a} onClick={() => setForm(f => ({ ...f, assignee: a }))} style={{ padding: '4px 12px', borderRadius: '6px', border: '1px solid', fontSize: '0.8rem', cursor: 'pointer', background: form.assignee === a ? ASSIGNEE_CONFIG[a].bg : 'transparent', color: form.assignee === a ? ASSIGNEE_CONFIG[a].color : '#6b7280', borderColor: form.assignee === a ? ASSIGNEE_CONFIG[a].color : '#3a3a3a' }}>{a}</button>
              ))}
              {['P1', 'P2', 'P3'].map(p => (
                <button key={p} onClick={() => setForm(f => ({ ...f, priority: p }))} style={{ padding: '4px 12px', borderRadius: '6px', border: '1px solid', fontSize: '0.8rem', cursor: 'pointer', background: form.priority === p ? PRIORITY_CONFIG[p].bg : 'transparent', color: form.priority === p ? PRIORITY_CONFIG[p].color : '#6b7280', borderColor: form.priority === p ? PRIORITY_CONFIG[p].color : '#3a3a3a' }}>{p}</button>
              ))}
            </div>
          )}
        </div>
        {/* Footer */}
        <div style={{ padding: '0.875rem 1.5rem', borderTop: '1px solid #2a2a2a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#4b5563' }}>Updated {new Date(card.updatedAt).toLocaleDateString()}</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {editing ? (
              <>
                <button onClick={() => { setEditing(false); setForm({ ...card }); }} style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid #3a3a3a', background: 'transparent', color: '#9ca3af', cursor: 'pointer', fontSize: '0.85rem' }}>Cancel</button>
                <button onClick={handleSave} style={{ padding: '6px 14px', borderRadius: '6px', border: 'none', background: '#3b82f6', color: '#fff', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>Save</button>
              </>
            ) : (
              <button onClick={() => setEditing(true)} style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid #3a3a3a', background: 'transparent', color: '#9ca3af', cursor: 'pointer', fontSize: '0.85rem' }}>Edit</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Add Card Form ─────────────────────────────────────────────────────────────
function AddCardForm({ swimlane, column, onAdd, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('P2');
  const [assignee, setAssignee] = useState('Dev');
  const ref = useRef(null);

  useEffect(() => { ref.current?.focus(); }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      id: `card-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || 'No description.',
      priority,
      assignee,
      swimlane,
      column,
      notes: '',
      updatedAt: new Date().toISOString(),
    });
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: '#252525', borderRadius: '8px', padding: '0.75rem', border: '1px solid #3a3a3a', marginTop: '0.5rem' }}>
      <input ref={ref} value={title} onChange={e => setTitle(e.target.value)} placeholder="Card title..." style={{ width: '100%', background: '#1a1a1a', border: '1px solid #3a3a3a', borderRadius: '6px', padding: '6px 10px', color: '#fff', fontSize: '0.875rem', marginBottom: '0.5rem', boxSizing: 'border-box' }} />
      <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Short description..." style={{ width: '100%', background: '#1a1a1a', border: '1px solid #3a3a3a', borderRadius: '6px', padding: '6px 10px', color: '#e5e7eb', fontSize: '0.8rem', marginBottom: '0.5rem', boxSizing: 'border-box' }} />
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
        {['P1', 'P2', 'P3'].map(p => (
          <button type="button" key={p} onClick={() => setPriority(p)} style={{ padding: '3px 10px', borderRadius: '5px', border: '1px solid', fontSize: '0.75rem', cursor: 'pointer', background: priority === p ? PRIORITY_CONFIG[p].bg : 'transparent', color: priority === p ? PRIORITY_CONFIG[p].color : '#6b7280', borderColor: priority === p ? PRIORITY_CONFIG[p].color : '#3a3a3a' }}>{p}</button>
        ))}
        {['Barry', 'Dev', 'Auto'].map(a => (
          <button type="button" key={a} onClick={() => setAssignee(a)} style={{ padding: '3px 10px', borderRadius: '5px', border: '1px solid', fontSize: '0.75rem', cursor: 'pointer', background: assignee === a ? ASSIGNEE_CONFIG[a].bg : 'transparent', color: assignee === a ? ASSIGNEE_CONFIG[a].color : '#6b7280', borderColor: assignee === a ? ASSIGNEE_CONFIG[a].color : '#3a3a3a' }}>{a}</button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        <button type="submit" style={{ flex: 1, padding: '6px', borderRadius: '6px', border: 'none', background: '#3b82f6', color: '#fff', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>Add Card</button>
        <button type="button" onClick={onCancel} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #3a3a3a', background: 'transparent', color: '#9ca3af', cursor: 'pointer', fontSize: '0.8rem' }}>Cancel</button>
      </div>
    </form>
  );
}

// ─── Single Card ───────────────────────────────────────────────────────────────
function KanbanCard({ card, onOpen, onDragStart }) {
  const prio = PRIORITY_CONFIG[card.priority] || {};
  const asgn = ASSIGNEE_CONFIG[card.assignee] || {};

  return (
    <div
      className="kanban-card"
      draggable
      onDragStart={() => onDragStart(card.id)}
      onClick={() => onOpen(card)}
      style={{
        background: 'linear-gradient(135deg, #1e1e1e 0%, #1a1a1a 100%)',
        borderRadius: '10px',
        padding: '0.8rem 0.85rem',
        marginBottom: '0.5rem',
        cursor: 'pointer',
        border: '1px solid #2a2a2a',
        userSelect: 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Priority accent bar */}
      {card.priority && (
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: prio.color, borderRadius: '10px 0 0 10px', opacity: 0.8 }} />
      )}
      <div style={{ paddingLeft: card.priority ? '0.4rem' : 0 }}>
        <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#f3f4f6', marginBottom: '0.35rem', lineHeight: 1.35 }}>{card.title}</div>
        <div style={{ fontSize: '0.76rem', color: '#5a6070', marginBottom: '0.55rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{card.description}</div>
        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {card.priority && (
            <span style={{ padding: '2px 7px', borderRadius: '5px', fontSize: '0.68rem', fontWeight: 800, background: prio.bg, color: prio.color, letterSpacing: '0.04em' }}>{card.priority}</span>
          )}
          <span style={{ padding: '2px 7px', borderRadius: '5px', fontSize: '0.68rem', fontWeight: 700, background: asgn.bg, color: asgn.color }}>{card.assignee}</span>
          <span style={{ marginLeft: 'auto', fontSize: '0.65rem', color: '#3a3a4a' }}>{new Date(card.updatedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Column ────────────────────────────────────────────────────────────────────
function KanbanColumn({ col, cards, swimlane, onOpen, onDragStart, onDrop, onAdd }) {
  const [adding, setAdding] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  return (
    <div
      style={{ minWidth: '220px', flex: '0 0 220px' }}
      onDragOver={e => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={() => { setDragOver(false); onDrop(col.id); }}
    >
      {/* Col header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.75rem', borderRadius: '6px', background: dragOver ? col.bg : 'rgba(255,255,255,0.03)', border: `1px solid ${dragOver ? col.color : 'transparent'}`, marginBottom: '0.5rem', transition: 'all 0.15s' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: col.color }}>{col.label}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {cards.length > 0 && <span style={{ fontSize: '0.7rem', background: col.bg, color: col.color, borderRadius: '10px', padding: '1px 7px', fontWeight: 700 }}>{cards.length}</span>}
          <button onClick={() => setAdding(true)} style={{ background: 'none', border: 'none', color: '#4b5563', cursor: 'pointer', fontSize: '1rem', lineHeight: 1, padding: '0', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#2a2a2a'; e.currentTarget.style.color = '#9ca3af'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#4b5563'; }}
          >+</button>
        </div>
      </div>
      {/* Cards */}
      <div style={{ minHeight: '40px' }}>
        {cards.map(card => (
          <KanbanCard key={card.id} card={card} onOpen={onOpen} onDragStart={onDragStart} />
        ))}
        {adding && (
          <AddCardForm swimlane={swimlane} column={col.id} onAdd={card => { onAdd(card); setAdding(false); }} onCancel={() => setAdding(false)} />
        )}
      </div>
    </div>
  );
}

// ─── Swimlane Row ──────────────────────────────────────────────────────────────
function SwimlaneRow({ lane, allCards, filteredIds, onOpen, onDragStart, onDrop, onAdd, collapsed, onToggle }) {
  const laneCards = allCards.filter(c => c.swimlane === lane.id && filteredIds.has(c.id));
  const totalCount = allCards.filter(c => c.swimlane === lane.id).length;

  return (
    <div style={{ marginBottom: '1.5rem' }}>
      {/* Swimlane header */}
      <div
        onClick={onToggle}
        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 1rem', background: '#161616', borderRadius: '8px', marginBottom: '0.75rem', cursor: 'pointer', border: '1px solid #222', userSelect: 'none' }}
        onMouseEnter={e => { e.currentTarget.style.background = '#1a1a1a'; }}
        onMouseLeave={e => { e.currentTarget.style.background = '#161616'; }}
      >
        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#e5e7eb' }}>{lane.label}</span>
        <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{lane.desc}</span>
        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#4b5563' }}>{totalCount} cards</span>
        <span style={{ fontSize: '0.7rem', color: '#4b5563', transform: collapsed ? 'rotate(-90deg)' : 'rotate(0)', transition: 'transform 0.2s', display: 'inline-block' }}>▼</span>
      </div>
      {/* Columns grid */}
      {!collapsed && (
        <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {COLUMNS.map(col => (
            <KanbanColumn
              key={col.id}
              col={col}
              cards={laneCards.filter(c => c.column === col.id)}
              swimlane={lane.id}
              onOpen={onOpen}
              onDragStart={onDragStart}
              onDrop={(colId) => onDrop(lane.id, colId)}
              onAdd={onAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function KanbanClient({ initialData }) {
  const [cards, setCards] = useState(initialData.cards);
  const [modalCard, setModalCard] = useState(null);
  const [search, setSearch] = useState('');
  const [filterLane, setFilterLane] = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [collapsed, setCollapsed] = useState({});
  const dragCardId = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('kanban-cards');
      if (saved) setCards(JSON.parse(saved));
    } catch {}
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    try { localStorage.setItem('kanban-cards', JSON.stringify(cards)); } catch {}
  }, [cards]);

  const handleDragStart = useCallback((cardId) => { dragCardId.current = cardId; }, []);

  const handleDrop = useCallback((laneId, colId) => {
    if (!dragCardId.current) return;
    setCards(prev => prev.map(c =>
      c.id === dragCardId.current ? { ...c, swimlane: laneId, column: colId, updatedAt: new Date().toISOString() } : c
    ));
    dragCardId.current = null;
  }, []);

  const handleAdd = useCallback((card) => {
    setCards(prev => [card, ...prev]);
  }, []);

  const handleSave = useCallback((updated) => {
    setCards(prev => prev.map(c => c.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : c));
    setModalCard(updated);
  }, []);

  const toggleLane = useCallback((laneId) => {
    setCollapsed(prev => ({ ...prev, [laneId]: !prev[laneId] }));
  }, []);

  // Filter logic
  const filteredIds = new Set(
    cards.filter(c => {
      if (filterLane && c.swimlane !== filterLane) return false;
      if (filterAssignee && c.assignee !== filterAssignee) return false;
      if (filterPriority && c.priority !== filterPriority) return false;
      if (search) {
        const q = search.toLowerCase();
        return c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || (c.notes || '').toLowerCase().includes(q);
      }
      return true;
    }).map(c => c.id)
  );

  // Stats
  const blockedCount = cards.filter(c => c.column === 'blocked').length;
  const inProgressCount = cards.filter(c => c.column === 'inprogress').length;
  const todayStr = new Date().toLocaleDateString();
  const doneToday = cards.filter(c => c.column === 'done' && new Date(c.updatedAt).toLocaleDateString() === todayStr).length;

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f' }}>
      {/* Top bar */}
      <div style={{ background: 'rgba(10,10,10,0.95)', borderBottom: '1px solid #1e1e1e', position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(12px)' }}>
        {/* Stats row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '0.75rem 1.5rem', borderBottom: '1px solid #151515', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '1.1rem' }}>🏗️</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>NuPeeks Kanban</span>
          </div>
          <div className="kanban-topbar-stats" style={{ display: 'flex', gap: '0.75rem', flex: 1, flexWrap: 'wrap' }}>
            <StatPill label="Blocked" value={blockedCount} color="#ef4444" />
            <StatPill label="In Progress" value={inProgressCount} color="#eab308" />
            <StatPill label="Done Today" value={doneToday} color="#22c55e" />
            <StatPill label="Total" value={cards.length} color="#6b7280" />
          </div>
        </div>
        {/* Filter row */}
        <div className="kanban-filters" style={{ display: 'flex', gap: '0.6rem', padding: '0.6rem 1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search..."
            style={{ background: '#181818', border: '1px solid #2a2a2a', borderRadius: '7px', padding: '6px 12px', color: '#e5e7eb', fontSize: '0.83rem', width: '180px', outline: 'none', transition: 'border-color 0.15s' }}
            onFocus={e => e.target.style.borderColor = '#3b82f6'}
            onBlur={e => e.target.style.borderColor = '#2a2a2a'}
          />
          <FilterSelect value={filterLane} onChange={setFilterLane} options={[['', 'All Swimlanes'], ...SWIMLANES.map(l => [l.id, l.label])]} />
          <FilterSelect value={filterAssignee} onChange={setFilterAssignee} options={[['', 'All Assignees'], ['Barry', '🟠 Barry'], ['Dev', '🟢 Dev'], ['Auto', '🔵 Auto']]} />
          <FilterSelect value={filterPriority} onChange={setFilterPriority} options={[['', 'All Priorities'], ['P1', '🔴 P1'], ['P2', '🟡 P2'], ['P3', '🔵 P3']]} />
          {(search || filterLane || filterAssignee || filterPriority) && (
            <button onClick={() => { setSearch(''); setFilterLane(''); setFilterAssignee(''); setFilterPriority(''); }}
              style={{ padding: '5px 12px', borderRadius: '6px', border: '1px solid #3a3a3a', background: 'transparent', color: '#9ca3af', cursor: 'pointer', fontSize: '0.78rem', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#5a5a5a'; e.currentTarget.style.color = '#e5e7eb'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#3a3a3a'; e.currentTarget.style.color = '#9ca3af'; }}>
              Clear
            </button>
          )}
          <span style={{ marginLeft: 'auto', fontSize: '0.72rem', color: '#3a3a4a' }}>{filteredIds.size} cards</span>
        </div>
      </div>

      {/* Board */}
      <div style={{ padding: '1.5rem' }}>
        {/* Column labels header */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', paddingLeft: '0', overflowX: 'auto' }}>
          <div style={{ minWidth: '220px', flex: '0 0 220px' }} />
          {/* Column header labels displayed above first swimlane */}
        </div>

        {SWIMLANES.map(lane => (
          <SwimlaneRow
            key={lane.id}
            lane={lane}
            allCards={cards}
            filteredIds={filteredIds}
            onOpen={setModalCard}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
            onAdd={handleAdd}
            collapsed={!!collapsed[lane.id]}
            onToggle={() => toggleLane(lane.id)}
          />
        ))}
      </div>

      {/* Modal */}
      {modalCard && (
        <CardModal
          card={modalCard}
          onClose={() => setModalCard(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function StatPill({ label, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, display: 'inline-block' }} />
      <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{label}:</span>
      <span style={{ fontSize: '0.8rem', fontWeight: 700, color }}>{value}</span>
    </div>
  );
}

function FilterSelect({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '6px', padding: '5px 10px', color: '#e5e7eb', fontSize: '0.85rem', cursor: 'pointer', outline: 'none' }}
    >
      {options.map(([val, label]) => (
        <option key={val} value={val}>{label}</option>
      ))}
    </select>
  );
}
