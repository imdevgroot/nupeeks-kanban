export const SWIMLANES = [
  { id: 'revenue', label: '💰 Revenue', desc: 'Lead gen, outreach, products, payments' },
  { id: 'dev', label: '🏗️ Dev & Projects', desc: 'Builds, deploys, improvements' },
  { id: 'content', label: '📱 Content', desc: 'YouTube Shorts, Instagram' },
  { id: 'games', label: '🎮 Pokémon & Games', desc: 'PMEX, GO, BlueStacks automation' },
  { id: 'infra', label: '🔧 Infrastructure', desc: 'Discord, crons, tools, config' },
];

export const COLUMNS = [
  { id: 'blocked', label: '🔴 Blocked', color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  { id: 'backlog', label: '📋 Backlog', color: '#6b7280', bg: 'rgba(107,114,128,0.12)' },
  { id: 'inqueue', label: '🔵 In Queue', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  { id: 'inprogress', label: '🟡 In Progress', color: '#eab308', bg: 'rgba(234,179,8,0.12)' },
  { id: 'review', label: '👁️ Review', color: '#a855f7', bg: 'rgba(168,85,247,0.12)' },
  { id: 'done', label: '✅ Done', color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
];

export const PRIORITY_CONFIG = {
  P1: { label: '🔴 P1', color: '#ef4444', bg: 'rgba(239,68,68,0.15)' },
  P2: { label: '🟡 P2', color: '#eab308', bg: 'rgba(234,179,8,0.15)' },
  P3: { label: '🔵 P3', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
};

export const ASSIGNEE_CONFIG = {
  Barry: { color: '#f97316', bg: 'rgba(249,115,22,0.15)' },
  Dev: { color: '#22c55e', bg: 'rgba(34,197,94,0.15)' },
  Auto: { color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
};
