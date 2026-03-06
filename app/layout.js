export const metadata = {
  title: "Barry's Kanban — NuPeeks HQ",
  description: 'Project management board for NuPeeks operations',

  openGraph: {
    title: 'NuPeeks Kanban',
    description: 'Project management dashboard for NuPeeks operations',
    url: 'https://barry-kanban.vercel.app',
    siteName: 'NuPeeks Kanban',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'NuPeeks Kanban' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NuPeeks Kanban',
    description: 'Project management dashboard for NuPeeks operations',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏗️</text></svg>" />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
          *, *::before, *::after { box-sizing: border-box; }
          ::selection { background: rgba(59,130,246,0.3); }
          ::-webkit-scrollbar { width: 6px; height: 6px; }
          ::-webkit-scrollbar-track { background: #0a0a0a; }
          ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 3px; }
          ::-webkit-scrollbar-thumb:hover { background: #3a3a3a; }
          @keyframes fadeIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:none} }
          @keyframes cardPop { from{opacity:0;transform:scale(0.96)} to{opacity:1;transform:scale(1)} }
          @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
          .kanban-card { animation: cardPop 0.2s ease; transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s !important; }
          .kanban-card:hover { border-color: #3a3a3a !important; box-shadow: 0 4px 16px rgba(0,0,0,0.5) !important; transform: translateY(-1px); }
          button { cursor: pointer; font-family: inherit; }
          input, select, textarea { font-family: inherit; }
          @media (max-width: 768px) {
            .kanban-topbar-stats { display: none !important; }
            .kanban-filters { gap: 6px !important; }
            .kanban-filters input { width: 140px !important; }
            .kanban-filters select { display: none !important; }
          }
        `}</style>
      </head>
      <body style={{ margin: 0, background: '#0a0a0a', color: '#e5e7eb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", minHeight: '100vh', WebkitFontSmoothing: 'antialiased' }}>
        {children}
      </body>
    </html>
  );
}
