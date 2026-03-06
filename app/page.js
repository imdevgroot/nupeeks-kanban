import { readFileSync } from 'fs';
import { join } from 'path';
import KanbanClient from './components/KanbanClient';

export const dynamic = 'force-dynamic';

export default function Home() {
  let boardData;
  try {
    const raw = readFileSync(join(process.cwd(), 'data', 'board.json'), 'utf-8');
    boardData = JSON.parse(raw);
  } catch {
    boardData = { cards: [], lastUpdated: new Date().toISOString() };
  }
  return <KanbanClient initialData={boardData} />;
}
