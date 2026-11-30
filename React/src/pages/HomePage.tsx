import { useState, type FormEvent } from 'react';

import { PixelKitsune } from '../components/icons/PixelKitsune';

const CSS = `
  * { margin:0; padding:0; box-sizing:border-box; }

  .fw {
    min-height:100vh;
    background:#060A10;
    font-family:'DM Mono', monospace;
    color:#C8D0DC;
    width:100%;
  }

  /* ═══ TOP BAR — full width ═══ */
  .fw-top {
    position:fixed; top:0; left:0; right:0; z-index:50;
    height:48px;
    background:#060A10;
    border-bottom:1px solid rgba(255,255,255,.05);
    display:flex; align-items:center;
  }
  .fw-brand {
    display:flex; align-items:center; gap:8px;
    padding:0 20px; min-width:240px;
  }
  .fw-brand-icon {
    width:22px; height:22px; border-radius:50%;
    background:linear-gradient(135deg,#38BDF8,#00AA88);
    display:flex; align-items:center; justify-content:center;
  }
  .fw-brand-icon::after {
    content:''; width:8px; height:8px;
    border-radius:50%; background:#060A10;
  }
  .fw-brand-name {
    font-family:'Unbounded',sans-serif;
    font-weight:700; font-size:13px;
    letter-spacing:.06em; text-transform:uppercase;
    color:#E0E4EC;
  }
  .fw-brand-name span { color:#38BDF8; }

  .fw-search-wrap {
    flex:1; display:flex; justify-content:center;
  }
  .fw-search {
    width:320px; position:relative;
  }
  .fw-search input {
    width:100%; padding:6px 12px 6px 32px;
    background:rgba(255,255,255,.03);
    border:1px solid rgba(255,255,255,.06);
    border-radius:6px; color:#C8D0DC;
    font-family:'DM Mono',monospace; font-size:11px;
    outline:none; transition:.3s;
  }
  .fw-search input:focus {
    border-color:rgba(56,189,248,.3);
    background:rgba(56,189,248,.03);
  }
  .fw-search input::placeholder { color:#1e2430; }
  .fw-search .si {
    position:absolute; left:10px; top:50%;
    transform:translateY(-50%);
    color:#1e2430; font-size:12px;
  }

  .fw-actions {
    display:flex; align-items:center; gap:4px;
    padding:0 16px; min-width:240px;
    justify-content:flex-end;
  }
  .fw-abtn {
    width:32px; height:32px; border-radius:8px;
    border:none; cursor:pointer;
    background:transparent; color:#3a4250;
    font-size:14px;
    display:flex; align-items:center; justify-content:center;
    transition:.2s; position:relative;
  }
  .fw-abtn:hover { background:rgba(255,255,255,.04); color:#C8D0DC; }
  .fw-abtn .nd {
    position:absolute; top:4px; right:4px;
    width:5px; height:5px; border-radius:50%;
    background:#FF6B6B;
  }
  .fw-avatar-btn {
    width:30px; height:30px; border-radius:8px;
    margin-left:8px;
    background:rgba(56,189,248,.08);
    border:1px solid rgba(56,189,248,.2);
    display:flex; align-items:center; justify-content:center;
    cursor:pointer; transition:.2s;
  }
  .fw-avatar-btn:hover {
    border-color:#38BDF8;
    box-shadow:0 0 8px rgba(56,189,248,.2);
  }

  /* ═══ FULL-WIDTH GRID — sin max-width ═══ */
  .fw-grid {
    display:grid;
    grid-template-columns:260px 1fr 320px;
    width:100%;
    padding-top:48px;
    min-height:100vh;
  }

  /* ═══ LEFT — edge to edge ═══ */
  .fw-left {
    background:#080C14;
    border-right:1px solid rgba(255,255,255,.04);
    padding:14px 10px;
    display:flex; flex-direction:column;
    position:sticky; top:48px;
    height:calc(100vh - 48px);
    overflow-y:auto;
  }
  .fw-left::-webkit-scrollbar { width:0; }

  .fw-nav { display:flex; flex-direction:column; gap:1px; }
  .fw-nav-a {
    display:flex; align-items:center; gap:10px;
    padding:10px 14px; border-radius:8px;
    text-decoration:none; color:#3a4250;
    font-size:12px; transition:.2s;
    border:1px solid transparent;
  }
  .fw-nav-a:hover { color:#8a95a8; background:rgba(255,255,255,.02); }
  .fw-nav-a.on {
    color:#38BDF8;
    background:rgba(56,189,248,.05);
    border-color:rgba(56,189,248,.08);
  }
  .fw-nav-a .gi { width:18px; text-align:center; font-size:13px; }
  .fw-nav-a .gb {
    margin-left:auto; padding:1px 5px;
    border-radius:4px; font-size:8px;
    background:rgba(255,107,107,.12); color:#FF6B6B;
  }

  .fw-sep { height:1px; background:rgba(255,255,255,.03); margin:10px 0; }
  .fw-label {
    font-size:8px; letter-spacing:.18em;
    text-transform:uppercase; color:#1e2430;
    padding:0 14px; margin-bottom:6px;
  }

  .fw-topic {
    display:flex; align-items:center; gap:8px;
    padding:6px 14px; border-radius:6px;
    cursor:pointer; text-decoration:none; transition:.2s;
  }
  .fw-topic:hover { background:rgba(255,255,255,.02); }
  .fw-topic-dot { width:5px; height:5px; border-radius:50%; flex:none; }
  .fw-topic-name { font-size:11px; color:#5a6478; }
  .fw-topic:hover .fw-topic-name { color:#8a95a8; }

  .fw-left-btm { margin-top:auto; }
  .fw-user-chip {
    display:flex; align-items:center; gap:10px;
    padding:10px 14px; border-radius:10px;
    background:rgba(255,255,255,.015);
    border:1px solid rgba(255,255,255,.04);
    cursor:pointer; transition:.2s;
  }
  .fw-user-chip:hover { border-color:rgba(56,189,248,.15); }
  .fw-user-av {
    width:30px; height:30px; border-radius:8px;
    background:rgba(56,189,248,.06);
    border:1px solid rgba(56,189,248,.15);
    display:flex; align-items:center; justify-content:center;
    flex:none;
  }
  .fw-user-info { flex:1; min-width:0; }
  .fw-user-name { font-size:11px; font-weight:600; color:#E0E4EC; }
  .fw-user-handle { font-size:9px; color:#1e2430; }
  .fw-user-dot {
    width:6px; height:6px; border-radius:50%;
    background:#00AA88; box-shadow:0 0 6px #00AA88;
    flex:none;
  }

  /* ═══ CENTER — llena todo el espacio ═══ */
  .fw-center {
    background:#060A10;
    padding:16px 24px;
    display:flex; flex-direction:column;
    gap:12px;
    min-width:0;
  }

  .fw-feed-head {
    display:flex; align-items:center;
    justify-content:space-between;
  }
  .fw-feed-title {
    font-family:'Unbounded',sans-serif;
    font-weight:700; font-size:10px;
    letter-spacing:.18em; text-transform:uppercase;
    color:#3a4250;
    display:flex; align-items:center; gap:8px;
  }
  .fw-live {
    width:6px; height:6px; border-radius:50%;
    background:#00AA88;
    animation:fwBlink 1.5s ease-in-out infinite;
  }
  @keyframes fwBlink { 0%,100%{opacity:.4} 50%{opacity:1} }
  .fw-tabs { display:flex; gap:2px; }
  .fw-tab {
    padding:4px 14px; border-radius:6px;
    border:none; background:transparent;
    color:#1e2430; font-family:'DM Mono',monospace;
    font-size:10px; cursor:pointer; transition:.2s;
  }
  .fw-tab:hover { color:#5a6478; }
  .fw-tab.on { background:rgba(56,189,248,.08); color:#38BDF8; }

  /* Composer */
  .fw-compose {
    background:#0B0F17;
    border:1px solid rgba(255,255,255,.04);
    border-radius:12px;
    transition:.3s;
  }
  .fw-compose:focus-within { border-color:rgba(56,189,248,.15); }
  .fw-c-row { display:flex; gap:12px; padding:14px 16px; }
  .fw-c-av {
    width:36px; height:36px; border-radius:10px;
    background:rgba(56,189,248,.06);
    border:1px solid rgba(56,189,248,.15);
    display:flex; align-items:center; justify-content:center;
    flex:none;
  }
  .fw-c-input {
    flex:1; background:transparent; border:none;
    color:#C8D0DC; font-family:'DM Mono',monospace;
    font-size:13px; resize:none; outline:none;
    min-height:50px; line-height:1.6;
  }
  .fw-c-input::placeholder { color:#1e2430; }
  .fw-c-bar {
    display:flex; align-items:center;
    justify-content:space-between;
    padding:8px 16px;
    border-top:1px solid rgba(255,255,255,.03);
  }
  .fw-c-tools { display:flex; gap:2px; }
  .fw-ctool {
    width:28px; height:28px; border-radius:6px;
    border:none; background:transparent;
    color:#1e2430; cursor:pointer; font-size:13px;
    display:flex; align-items:center; justify-content:center;
    transition:.2s;
  }
  .fw-ctool:hover { background:rgba(56,189,248,.06); color:#38BDF8; }
  .fw-ccount { font-size:9px; color:#1e2430; margin-right:8px; }
  .fw-send {
    padding:6px 18px; border:none; border-radius:8px;
    cursor:pointer; font-family:'DM Mono',monospace;
    font-size:10px; font-weight:700;
    letter-spacing:.08em; text-transform:uppercase;
    background:linear-gradient(135deg,#38BDF8,#00AA88);
    color:#060A10; transition:.2s;
  }
  .fw-send:hover { box-shadow:0 4px 16px rgba(56,189,248,.25); }
  .fw-send:disabled { opacity:.3; cursor:not-allowed; box-shadow:none; }

  /* Post */
  .fw-post {
    background:#0B0F17;
    border:1px solid rgba(255,255,255,.04);
    border-radius:12px;
    overflow:hidden;
    transition:.25s;
    animation:fwIn .4s ease both;
  }
  .fw-post:hover { border-color:rgba(56,189,248,.1); }
  @keyframes fwIn {
    from { opacity:0; transform:translateY(6px); }
    to { opacity:1; transform:translateY(0); }
  }

  .fw-p-head {
    display:flex; align-items:flex-start;
    gap:10px; padding:14px 16px 0;
  }
  .fw-p-av {
    width:38px; height:38px; border-radius:10px;
    flex:none; display:flex;
    align-items:center; justify-content:center;
    border:1px solid rgba(255,255,255,.05);
  }
  .fw-p-meta { flex:1; min-width:0; }
  .fw-p-row { display:flex; align-items:center; gap:6px; }
  .fw-p-name {
    font-size:12px; font-weight:600; color:#E0E4EC;
    text-decoration:none;
  }
  .fw-p-name:hover { color:#38BDF8; }
  .fw-p-badge {
    font-size:8px; padding:1px 5px; border-radius:4px;
    background:rgba(0,170,136,.1); color:#00AA88;
    border:1px solid rgba(0,170,136,.15);
  }
  .fw-p-sub {
    font-size:10px; color:#1e2430; margin-top:2px;
    display:flex; gap:4px; align-items:center;
  }
  .fw-p-sub .sp { width:2px; height:2px; border-radius:50%; background:#1e2430; }
  .fw-p-menu {
    background:none; border:none; cursor:pointer;
    color:#1e2430; font-size:16px; padding:2px 6px;
    border-radius:4px; transition:.2s;
  }
  .fw-p-menu:hover { background:rgba(255,255,255,.03); color:#5a6478; }

  .fw-p-body { padding:10px 16px 0; }
  .fw-p-text {
    font-size:13px; line-height:1.65; color:#8a95a8;
    white-space:pre-wrap; word-break:break-word;
  }
  .fw-p-text .h { color:#38BDF8; cursor:pointer; }
  .fw-p-text .m { color:#00AA88; cursor:pointer; }

  .fw-p-media {
    margin:10px 16px 0; border-radius:8px;
    aspect-ratio:16/6; overflow:hidden;
    border:1px solid rgba(255,255,255,.03);
    background:#060A10; position:relative;
    display:flex; align-items:center; justify-content:center;
  }
  .fw-p-media::before {
    content:''; position:absolute; inset:0;
    background:
      linear-gradient(rgba(56,189,248,.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(56,189,248,.03) 1px, transparent 1px);
    background-size:20px 20px;
  }
  .fw-p-media::after {
    content:''; position:absolute; inset:0;
    background:
      radial-gradient(ellipse at 30% 60%, rgba(56,189,248,.1), transparent 50%),
      radial-gradient(ellipse at 70% 30%, rgba(0,170,136,.06), transparent 40%);
  }
  .fw-p-media-lb {
    position:relative; z-index:1;
    font-size:8px; letter-spacing:.3em;
    text-transform:uppercase; color:#1e2430;
  }

  .fw-p-stats {
    display:flex; gap:14px; padding:8px 16px 0;
    font-size:10px; color:#1e2430;
  }

  .fw-p-acts {
    display:flex; margin-top:8px;
    border-top:1px solid rgba(255,255,255,.03);
  }
  .fw-pa {
    flex:1; padding:8px;
    background:none; border:none; cursor:pointer;
    font-family:'DM Mono',monospace; font-size:11px;
    color:#1e2430;
    display:flex; align-items:center;
    justify-content:center; gap:5px;
    transition:.2s;
  }
  .fw-pa:hover { color:#5a6478; background:rgba(255,255,255,.01); }
  .fw-pa.on { color:#FF6B6B; }
  .fw-pa.on:hover { color:#FF6B6B; background:rgba(255,107,107,.03); }

  /* ═══ RIGHT — edge to edge ═══ */
  .fw-right {
    background:#080C14;
    border-left:1px solid rgba(255,255,255,.04);
    padding:14px;
    display:flex; flex-direction:column; gap:12px;
    position:sticky; top:48px;
    height:calc(100vh - 48px);
    overflow-y:auto;
  }
  .fw-right::-webkit-scrollbar { width:0; }

  .fw-card {
    background:#0B0F17;
    border:1px solid rgba(255,255,255,.04);
    border-radius:12px; padding:14px;
  }
  .fw-card-t {
    font-size:8px; letter-spacing:.18em;
    text-transform:uppercase; color:#1e2430;
    margin-bottom:10px;
    display:flex; align-items:center; gap:8px;
  }
  .fw-card-t::after {
    content:''; flex:1; height:1px;
    background:rgba(255,255,255,.03);
  }

  .fw-stats { display:flex; }
  .fw-st {
    flex:1; text-align:center; padding:6px 0;
    border-right:1px solid rgba(255,255,255,.03);
  }
  .fw-st:last-child { border-right:none; }
  .fw-st-v {
    font-family:'Unbounded',sans-serif;
    font-weight:700; font-size:15px;
  }
  .fw-st-v.b { color:#38BDF8; }
  .fw-st-v.g { color:#00AA88; }
  .fw-st-v.o { color:#E95420; }
  .fw-st-v.p { color:#7C3AED; }
  .fw-st-l {
    font-size:7px; color:#1e2430;
    letter-spacing:.1em; text-transform:uppercase;
    margin-top:2px;
  }

  .fw-trend {
    display:flex; align-items:center;
    justify-content:space-between;
    padding:7px 0;
    border-bottom:1px solid rgba(255,255,255,.02);
    cursor:pointer; transition:.2s;
    text-decoration:none;
  }
  .fw-trend:last-child { border-bottom:none; }
  .fw-trend:hover .fw-trend-tag { color:#38BDF8; }
  .fw-trend-l { display:flex; align-items:center; gap:8px; }
  .fw-trend-bar { width:3px; height:20px; border-radius:2px; flex:none; }
  .fw-trend-tag {
    font-size:12px; color:#8a95a8; font-weight:600;
    transition:.2s;
  }
  .fw-trend-cat {
    font-size:8px; color:#1e2430;
    letter-spacing:.08em; text-transform:uppercase;
    margin-top:1px;
  }
  .fw-trend-n { font-size:9px; color:#1e2430; }

  .fw-person {
    display:flex; align-items:center; gap:8px;
    padding:7px 0;
    border-bottom:1px solid rgba(255,255,255,.02);
  }
  .fw-person:last-child { border-bottom:none; }
  .fw-person-av {
    width:32px; height:32px; border-radius:8px;
    display:flex; align-items:center; justify-content:center;
    background:rgba(56,189,248,.05);
    border:1px solid rgba(56,189,248,.1);
    flex:none;
  }
  .fw-person-info { flex:1; min-width:0; }
  .fw-person-name {
    font-size:11px; color:#E0E4EC; font-weight:600;
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .fw-person-h { font-size:9px; color:#1e2430; }
  .fw-follow {
    padding:4px 10px; border-radius:6px; border:none;
    cursor:pointer; font-family:'DM Mono',monospace;
    font-size:9px; font-weight:700; letter-spacing:.06em;
    background:rgba(56,189,248,.08); color:#38BDF8;
    border:1px solid rgba(56,189,248,.15);
    transition:.2s;
  }
  .fw-follow:hover { background:rgba(56,189,248,.15); }
  .fw-follow.done {
    background:rgba(0,170,136,.08); color:#00AA88;
    border-color:rgba(0,170,136,.15);
  }

  .fw-footer {
    font-size:8px; color:#12161e;
    text-align:center; line-height:2;
    letter-spacing:.05em; margin-top:auto;
  }
  .fw-footer a { color:#1e2430; text-decoration:none; }
  .fw-footer a:hover { color:#38BDF8; }

  /* ═══ RESPONSIVE ═══ */
  @media (max-width:1100px) {
    .fw-grid { grid-template-columns:220px 1fr 280px; }
  }
  @media (max-width:900px) {
    .fw-grid { grid-template-columns:56px 1fr; }
    .fw-right { display:none; }
    .fw-nav-a span:not(.gi) { display:none; }
    .fw-nav-a { justify-content:center; padding:10px; }
    .fw-label, .fw-topic, .fw-user-info,
    .fw-user-dot, .fw-sep { display:none; }
    .fw-user-chip { justify-content:center; padding:8px; }
    .fw-brand { min-width:auto; padding:0 12px; }
    .fw-brand-name { display:none; }
    .fw-actions { min-width:auto; }
  }
  @media (max-width:600px) {
    .fw-grid { grid-template-columns:1fr; }
    .fw-left { display:none; }
    .fw-center { padding:14px 12px; }
    .fw-search { width:160px; }
  }
`;

interface Post {
  id: string;
  name: string;
  handle: string;
  time: string;
  text: string;
  likes: number;
  comments: number;
  reposts: number;
  liked: boolean;
  color: string;
  badge?: string;
  media?: boolean;
}

const SEED: Post[] = [
  {
    id: 'p1', name: 'Bastián Alfaro', handle: '@bastian',
    time: '2h',
    text: 'Pipeline en Azure DevOps — Security → Go build → React build → Vitest → Docker → Summary.\n\nTodo automatizado. #CI_CD #AzureDevOps',
    likes: 24, comments: 7, reposts: 3,
    liked: false, color: '#38BDF8', badge: 'DEV', media: true,
  },
  {
    id: 'p2', name: 'GoCachy Bot', handle: '@gocachy',
    time: '4h',
    text: 'Build completado. 49 tests ejecutados, 0 fallos, duración 3m 42s.\n\n@bastian pipeline operativo.',
    likes: 18, comments: 2, reposts: 1,
    liked: true, color: '#00AA88', badge: 'BOT',
  },
  {
    id: 'p3', name: 'Dev Community', handle: '@devcl',
    time: '6h',
    text: 'El 73% de bugs en producción se detectan con tests automatizados antes que con code review manual.\n\n¿Tu equipo ya tiene CI/CD? #DevOps #Testing',
    likes: 89, comments: 31, reposts: 22,
    liked: false, color: '#E95420', badge: 'NEWS',
  },
];

const TOPICS = [
  { name: '#GoCachy', color: '#38BDF8' },
  { name: '#ReactNative', color: '#00AA88' },
  { name: '#AzureDevOps', color: '#E95420' },
  { name: '#GoLang', color: '#7C3AED' },
];

const TRENDING = [
  { tag: '#GoCachy', cat: 'Proyecto', n: '1.2K', color: '#38BDF8' },
  { tag: '#ReactNative', cat: 'Mobile', n: '890', color: '#00AA88' },
  { tag: '#AzureDevOps', cat: 'CI/CD', n: '654', color: '#E95420' },
  { tag: '#GoLang', cat: 'Backend', n: '523', color: '#7C3AED' },
  { tag: '#CosmosDB', cat: 'Database', n: '312', color: '#FF6B6B' },
];

const PEOPLE = [
  { name: 'Sofía Ramírez', handle: '@sofia' },
  { name: 'Pedro Muñoz', handle: '@pedro' },
  { name: 'Valentina T.', handle: '@valen' },
  { name: 'Diego Herrera', handle: '@diego' },
];

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>(SEED);
  const [text, setText] = useState('');
  const [following, setFollowing] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setPosts(prev => prev.map(p =>
      p.id === id
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
  };

  const toggleFollow = (h: string) => {
    setFollowing(prev => {
      const n = new Set(prev);
      n.has(h) ? n.delete(h) : n.add(h);
      return n;
    });
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setPosts([{
      id: `p${Date.now()}`,
      name: 'Tu Nombre',
      handle: '@tu_usuario',
      time: 'ahora',
      text,
      likes: 0, comments: 0, reposts: 0,
      liked: false, color: '#38BDF8',
    }, ...posts]);
    setText('');
  };

  const render = (t: string) =>
    t.split(/(#\w+|@\w+)/g).map((p, i) =>
      p.startsWith('#') ? <span key={i} className="h">{p}</span>
      : p.startsWith('@') ? <span key={i} className="m">{p}</span>
      : <span key={i}>{p}</span>
    );

  return (
    <div className="fw">
      <style>{CSS}</style>

      {/* ═══ TOP BAR ═══ */}
      <header className="fw-top">
        <div className="fw-brand">
          <div className="fw-brand-icon" />
          <span className="fw-brand-name">Go<span>Cachy</span></span>
        </div>
        <div className="fw-search-wrap">
          <div className="fw-search">
            <span className="si">⌕</span>
            <input type="text" placeholder="Buscar..." />
          </div>
        </div>
        <div className="fw-actions">
          <button className="fw-abtn" title="Mensajes">✉<span className="nd" /></button>
          <button className="fw-abtn" title="Alertas">◉<span className="nd" /></button>
          <button className="fw-abtn" title="Ajustes">⚙</button>
          <div className="fw-avatar-btn">
            <PixelKitsune size={18} pose="idle" />
          </div>
        </div>
      </header>

      {/* ═══ GRID FULL WIDTH ═══ */}
      <div className="fw-grid">

        {/* LEFT */}
        <aside className="fw-left">
          <div className="fw-nav">
            <a href="#" className="fw-nav-a on"><span className="gi">◉</span><span>Feed</span></a>
            <a href="#" className="fw-nav-a"><span className="gi">◇</span><span>Explorar</span></a>
            <a href="#" className="fw-nav-a"><span className="gi">✉</span><span>Mensajes</span><span className="gb">3</span></a>
            <a href="#" className="fw-nav-a"><span className="gi">◈</span><span>Alertas</span><span className="gb">12</span></a>
            <a href="#" className="fw-nav-a"><span className="gi">☆</span><span>Guardados</span></a>
            <a href="#" className="fw-nav-a"><span className="gi">◐</span><span>Perfil</span></a>
          </div>

          <div className="fw-sep" />
          <div className="fw-label">Temas</div>
          {TOPICS.map(t => (
            <a key={t.name} href="#" className="fw-topic">
              <div className="fw-topic-dot" style={{ background: t.color }} />
              <span className="fw-topic-name">{t.name}</span>
            </a>
          ))}

          <div className="fw-sep" />
          <a href="#" className="fw-nav-a"><span className="gi">⚙</span><span>Configuración</span></a>

          <div className="fw-left-btm">
            <div className="fw-user-chip">
              <div className="fw-user-av"><PixelKitsune size={20} pose="happy" /></div>
              <div className="fw-user-info">
                <div className="fw-user-name">Bastián A.</div>
                <div className="fw-user-handle">@bastian</div>
              </div>
              <div className="fw-user-dot" />
            </div>
          </div>
        </aside>

        {/* CENTER — llena todo el espacio */}
        <main className="fw-center">
          <div className="fw-feed-head">
            <span className="fw-feed-title">
              <span className="fw-live" /> Feed
            </span>
            <div className="fw-tabs">
              <button className="fw-tab on">Todos</button>
              <button className="fw-tab">Seguidos</button>
              <button className="fw-tab">Tendencias</button>
            </div>
          </div>

          <form className="fw-compose" onSubmit={send}>
            <div className="fw-c-row">
              <div className="fw-c-av"><PixelKitsune size={24} pose="idle" /></div>
              <textarea
                className="fw-c-input"
                placeholder="¿Qué estás pensando?"
                value={text}
                onChange={e => setText(e.target.value)}
                rows={2}
              />
            </div>
            <div className="fw-c-bar">
              <div className="fw-c-tools">
                <button type="button" className="fw-ctool">◈</button>
                <button type="button" className="fw-ctool">▶</button>
                <button type="button" className="fw-ctool">☰</button>
                <button type="button" className="fw-ctool">◎</button>
              </div>
              <div style={{ display:'flex', alignItems:'center' }}>
                <span className="fw-ccount">{text.length}/500</span>
                <button type="submit" className="fw-send" disabled={!text.trim()}>Publicar</button>
              </div>
            </div>
          </form>

          {posts.map((p, i) => (
            <article key={p.id} className="fw-post" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="fw-p-head">
                <div className="fw-p-av" style={{ background: `${p.color}0a`, borderColor: `${p.color}20` }}>
                  <PixelKitsune size={30} pose="idle" />
                </div>
                <div className="fw-p-meta">
                  <div className="fw-p-row">
                    <a href="#" className="fw-p-name">{p.name}</a>
                    {p.badge && <span className="fw-p-badge">{p.badge}</span>}
                  </div>
                  <div className="fw-p-sub">
                    <span>{p.handle}</span>
                    <span className="sp" />
                    <span>{p.time}</span>
                  </div>
                </div>
                <button className="fw-p-menu">···</button>
              </div>

              <div className="fw-p-body">
                <p className="fw-p-text">{render(p.text)}</p>
              </div>

              {p.media && (
                <div className="fw-p-media">
                  <span className="fw-p-media-lb">Pipeline Dashboard</span>
                </div>
              )}

              <div className="fw-p-stats">
                <span>{p.likes} reacciones</span>
                <span>{p.comments} respuestas</span>
                <span>{p.reposts} reposts</span>
              </div>

              <div className="fw-p-acts">
                <button className={`fw-pa ${p.liked ? 'on' : ''}`} onClick={() => toggleLike(p.id)}>
                  {p.liked ? '♥' : '♡'} {p.likes}
                </button>
                <button className="fw-pa">💬 {p.comments}</button>
                <button className="fw-pa">↻ {p.reposts}</button>
                <button className="fw-pa">☆</button>
              </div>
            </article>
          ))}
        </main>

        {/* RIGHT */}
        <aside className="fw-right">
          <div className="fw-card">
            <div className="fw-card-t">Actividad</div>
            <div className="fw-stats">
              <div className="fw-st"><div className="fw-st-v b">{posts.length}</div><div className="fw-st-l">Posts</div></div>
              <div className="fw-st"><div className="fw-st-v g">128</div><div className="fw-st-l">Fans</div></div>
              <div className="fw-st"><div className="fw-st-v o">84</div><div className="fw-st-l">Sig</div></div>
              <div className="fw-st"><div className="fw-st-v p">2.4K</div><div className="fw-st-l">Likes</div></div>
            </div>
          </div>

          <div className="fw-card">
            <div className="fw-card-t">Tendencias</div>
            {TRENDING.map(t => (
              <a key={t.tag} href="#" className="fw-trend">
                <div className="fw-trend-l">
                  <div className="fw-trend-bar" style={{ background: t.color }} />
                  <div>
                    <div className="fw-trend-tag">{t.tag}</div>
                    <div className="fw-trend-cat">{t.cat}</div>
                  </div>
                </div>
                <span className="fw-trend-n">{t.n}</span>
              </a>
            ))}
          </div>

          <div className="fw-card">
            <div className="fw-card-t">Sugerencias</div>
            {PEOPLE.map(u => (
              <div key={u.handle} className="fw-person">
                <div className="fw-person-av"><PixelKitsune size={22} pose="idle" /></div>
                <div className="fw-person-info">
                  <div className="fw-person-name">{u.name}</div>
                  <div className="fw-person-h">{u.handle}</div>
                </div>
                <button
                  className={`fw-follow ${following.has(u.handle) ? 'done' : ''}`}
                  onClick={() => toggleFollow(u.handle)}
                >
                  {following.has(u.handle) ? 'OK' : 'Seguir'}
                </button>
              </div>
            ))}
          </div>

          <div className="fw-footer">
            GoCachy © 2026<br />
            <a href="#">Términos</a> · <a href="#">Privacidad</a> · <a href="#">Ayuda</a>
          </div>
        </aside>
      </div>
    </div>
  );
}