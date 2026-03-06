import { NextResponse } from 'next/server';
import { readFileSync, writeFileSync, existsSync } from 'fs';

const SECRET = 'nupeeks-kanban-2026';
const TMP_PATH = '/tmp/board.json';

// Default board state — updated on each deploy by the nightly cron
const DEFAULT_BOARD = {
  lastUpdated: '2026-03-04T06:09:00.000Z',
  cards: [
    // ── DONE ────────────────────────────────────────────────────────────────
    { id: 'lead-gen-pipeline', title: 'Lead Gen Pipeline', status: 'done', swimlane: 'revenue', description: 'Google Places scraper live. 152 prospects across 5+ niches. Demo: dynamic-plumbers-inglewood-nupeeks.vercel.app' },
    { id: 'sfs-tracker', title: 'SFS Tracker', status: 'done', swimlane: 'content', description: 'Live: sfs-tracker.vercel.app' },
    { id: 'stoic-daily-v2', title: 'Stoic Daily v2', status: 'done', swimlane: 'content', description: 'Full redesign, 128 quotes, 4 pages. Live: stoic-daily-nupeeks.vercel.app' },
    { id: 'proposal-generator', title: 'Proposal Generator', status: 'done', swimlane: 'client-work', description: 'Live preview, copy-as-email, print PDF, 3 packages. Live: proposal-generator-blue.vercel.app' },
    { id: 'pokemon-whos-that', title: "Pokemon: Who's That?", status: 'done', swimlane: 'own-projects', description: 'Daily Wordle-style, 6 guesses, hints, Hall of Fame. Live: pokemon-guess-nupeeks.vercel.app' },
    { id: 'pokedex-supreme', title: 'PokeDex Supreme', status: 'done', swimlane: 'own-projects', description: 'Full Gen I-IX, shiny toggle, detail pages. Live: pokedex-supreme-nupeeks.vercel.app' },
    { id: 'pokemon-team-builder', title: 'PokeTeam Builder', status: 'done', swimlane: 'own-projects', description: '6-slot team, coverage analysis, Showdown export. Live: pokemon-team-nupeeks.vercel.app' },
    { id: 'revenue-tracker', title: 'Revenue Goal Tracker', status: 'done', swimlane: 'revenue', description: 'Live: revenue-tracker-nupeeks.vercel.app' },
    { id: 'yt-title-gen', title: 'YT Title Generator', status: 'done', swimlane: 'content', description: 'Built by midnight cron. Live on Vercel.' },
    { id: 'invoice-gen', title: 'Invoice Generator', status: 'done', swimlane: 'client-work', description: 'Built by midnight cron. Live on Vercel.' },
    { id: 'pokedex-v2', title: 'PokeDex v2 (Sandbox)', status: 'done', swimlane: 'own-projects', description: 'Landing page + full dex. Rajdhani fonts, comparison tool, IV calc, all forms. Live: pokedex-v2-nupeeks.vercel.app' },
    { id: 'shorts-generator', title: 'Shorts Script Generator', status: 'done', swimlane: 'content', description: '10 pre-built scripts, 7 niches, library tab. Live: shorts-generator-nupeeks.vercel.app' },
    { id: 'marvel-wiki', title: 'Marvel Wiki', status: 'done', swimlane: 'content', description: '40 characters, detail pages, Shorts Queue. Live: marvel-wiki-xi.vercel.app' },
    { id: 'discord-infra', title: 'Discord Infrastructure', status: 'done', swimlane: 'infra', description: '6 servers wired, all channels populated, giveaways + auto-schedule channels added.' },
    { id: 'cron-fixes', title: 'Fix All Broken Crons', status: 'done', swimlane: 'infra', description: 'Root cause: delivery:announce fails when session idle. Fixed all 11 crons to delivery:none.' },
    { id: 'niche-expansion', title: 'Niche Expansion Scrape', status: 'done', swimlane: 'revenue', description: 'Scraped restaurant (20), landscaping (15), electrician (40), auto-repair (15), cleaning (25) = 115 new prospects' },
    // ── IN PROGRESS ──────────────────────────────────────────────────────────
    { id: 'pipeline-build-fix', title: 'Fix Pipeline Build Failures', status: 'inprogress', swimlane: 'revenue', description: 'pipeline-results.json shows build_failed — apostrophes/special chars in prospect names breaking JSX. Needs template sanitization.' },
    { id: 'pokedex-device-ui', title: 'PokeDex Clamshell UI', status: 'inprogress', swimlane: 'own-projects', description: "Barry: 'I like how it looks like a Pokedex wait!!!' — follow up, he wants UI styled as actual red clamshell Pokedex device with screens + buttons." },
    { id: 'pokemon-twitter-bot', title: 'Pokemon Twitter Bot', status: 'inprogress', swimlane: 'own-projects', description: 'Bot built at projects/pokemon-twitter-bot/bot.js. Waiting on Barry Twitter Dev account + 5 API keys.' },
    // ── IN QUEUE ─────────────────────────────────────────────────────────────
    { id: 'email-outreach-wave2', title: 'Email Outreach Wave 2', status: 'inqueue', swimlane: 'revenue', description: '115 new multi-niche prospects ready to email. Brevo configured. Queue up next wave.' },
    { id: 'freelance-rate-calc', title: 'Freelance Rate Calculator', status: 'inqueue', swimlane: 'client-work', description: 'Project spec in second-brain/projects/freelance-rate-calc.md — ready to build.' },
    { id: 'ig-caption-gen', title: 'IG Caption Generator', status: 'inqueue', swimlane: 'content', description: 'Project spec in second-brain/projects/ig-caption-gen.md — ready to build.' },
    // ── BLOCKED ──────────────────────────────────────────────────────────────
    { id: 'sms-pipeline', title: 'SMS Outreach Pipeline', status: 'blocked', swimlane: 'revenue', description: 'BLOCKED: Barry needs to provide Twilio keys. 35+ prospects ready.' },
    { id: 'digital-store-stripe', title: 'Digital Store (Stripe Live)', status: 'blocked', swimlane: 'revenue', description: 'BLOCKED: Barry needs Stripe live keys.' },
    { id: 'blog-service', title: 'Blog Service (OpenAI)', status: 'blocked', swimlane: 'client-work', description: 'BLOCKED: Barry needs to provide OpenAI API key.' },
    { id: 'twitter-bot-keys', title: 'Twitter API Keys', status: 'blocked', swimlane: 'own-projects', description: 'BLOCKED: Barry needs Twitter Developer account + 5 API keys. Free tier: 500 replies/mo.' },
    { id: 'bluestacks-automation', title: 'BlueStacks Automation', status: 'blocked', swimlane: 'own-projects', description: 'BLOCKED: Barry needs to install BlueStacks.' },
  ]
};

function readBoard() {
  try {
    if (existsSync(TMP_PATH)) {
      return JSON.parse(readFileSync(TMP_PATH, 'utf-8'));
    }
  } catch (e) {}
  return DEFAULT_BOARD;
}

function writeBoard(board) {
  try {
    writeFileSync(TMP_PATH, JSON.stringify(board, null, 2));
  } catch (e) {
    console.error('Board write failed:', e.message);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (body.secret !== SECRET) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }
    const newCards = body.cards || [];
    const current = readBoard();
    const cardMap = {};
    for (const card of current.cards) cardMap[card.id || card.title] = card;
    for (const card of newCards) {
      const key = card.id || card.title;
      if (cardMap[key]) {
        Object.assign(cardMap[key], card, { updatedAt: new Date().toISOString() });
      } else {
        cardMap[key] = { ...card, id: card.id || `card-${Date.now()}-${Math.random().toString(36).slice(2)}`, updatedAt: new Date().toISOString() };
      }
    }
    current.cards = Object.values(cardMap);
    current.lastUpdated = new Date().toISOString();
    writeBoard(current);
    return NextResponse.json({ ok: true, count: current.cards.length });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(readBoard());
}
