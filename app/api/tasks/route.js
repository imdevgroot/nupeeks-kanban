import { NextResponse } from 'next/server';
import { readFileSync, writeFileSync, existsSync } from 'fs';

const TMP_FILE = '/tmp/tasks.json';

function getDefaultTasks() {
  return {
    todo: [],
    inProgress: [],
    done: [
      { id: '9', title: 'Lead-gen pipeline', desc: 'Full pipeline: scrape, generate Next.js site, deploy Vercel, email draft. End-to-end done.', tag: 'lead-gen' },
      { id: '22', title: 'Stoic app', desc: 'Stoic daily quotes app built and deployed', tag: 'dev' },
      { id: '13', title: 'Kanban board', desc: 'Live at barry-kanban.vercel.app', tag: 'infra' },
      { id: '23', title: 'SFS tracker', desc: 'Instagram SFS tracker built', tag: 'instagram' },
      { id: '14', title: 'Discord setup', desc: '6 servers, all channels wired', tag: 'infra' },
    ],
  };
}

function readTasks() {
  try {
    if (existsSync(TMP_FILE)) {
      return JSON.parse(readFileSync(TMP_FILE, 'utf8'));
    }
  } catch (e) {}
  return getDefaultTasks();
}

function writeTasks(tasks) {
  try {
    writeFileSync(TMP_FILE, JSON.stringify(tasks, null, 2));
  } catch (e) {
    console.error('Tasks write failed:', e.message);
  }
}

export async function GET() {
  return NextResponse.json(readTasks());
}

export async function POST(req) {
  const { action, column, task, fromCol, toCol, taskId } = await req.json();
  const tasks = readTasks();

  if (action === 'add') {
    const newTask = { id: Date.now().toString(), title: task.title, desc: task.desc || '', tag: task.tag || 'general' };
    if (!tasks[column]) tasks[column] = [];
    tasks[column].unshift(newTask);
  } else if (action === 'move') {
    if (tasks[fromCol]) {
      const idx = tasks[fromCol].findIndex(t => t.id === taskId);
      if (idx !== -1) {
        const [moved] = tasks[fromCol].splice(idx, 1);
        if (!tasks[toCol]) tasks[toCol] = [];
        tasks[toCol].push(moved);
      }
    }
  } else if (action === 'delete') {
    for (const col of Object.keys(tasks)) {
      tasks[col] = tasks[col].filter(t => t.id !== taskId);
    }
  }

  writeTasks(tasks);
  return NextResponse.json(tasks);
}
