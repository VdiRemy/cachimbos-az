import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Phone,
  Flame,
  Sparkles,
  Leaf,
  Compass,
  Feather,
  Eye,
  EyeOff,
} from 'lucide-react';

// ============================================================================
// 1. MOTOR DE FUMAÇA AROMÁTICA INTERATIVA (CANVAS HTML5)
// ============================================================================
function InteractiveSmokeCanvas({ enabled }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const pointerRef = useRef({ x: null, y: null, active: false });
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    if (!enabled) {
      particlesRef.current = [];
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
      return;
    }

    const spawnSmoke = (x, y, amount = 2) => {
      for (let i = 0; i < amount; i++) {
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.65,
          vy: -0.55 - Math.random() * 0.95,
          radius: 10 + Math.random() * 14,
          growth: 0.28 + Math.random() * 0.25,
          alpha: 0.14 + Math.random() * 0.1,
          decay: 0.0018 + Math.random() * 0.0014,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.02 + Math.random() * 0.02,
          warm: Math.random() > 0.72,
        });
      }
    };

    const onPointerMove = (e) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      spawnSmoke(e.clientX, e.clientY, 2);
    };

    const onPointerDown = (e) => {
      spawnSmoke(e.clientX, e.clientY, 8);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.45;
        p.y += p.vy;
        p.radius += p.growth;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        if (p.warm) {
          grad.addColorStop(0, `rgba(226, 168, 86, ${p.alpha * 0.85})`);
          grad.addColorStop(0.5, `rgba(185, 145, 105, ${p.alpha * 0.35})`);
          grad.addColorStop(1, 'rgba(11, 8, 6, 0)');
        } else {
          grad.addColorStop(0, `rgba(235, 226, 213, ${p.alpha})`);
          grad.addColorStop(0.55, `rgba(168, 152, 134, ${p.alpha * 0.35})`);
          grad.addColorStop(1, 'rgba(11, 8, 6, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
    />
  );
}

// ============================================================================
// 2. ILUSTRAÇÃO VETORIAL DO CACHIMBO ENTALHADO E SIMBOLOGIA ANCESTRAL
// ============================================================================
function SacredPipeArtwork() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Brilho âmbar de brasa ao fundo */}
      <div
        className="absolute -inset-6 rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 46% 36%, #D48C3B 0%, rgba(94,140,97,0.18) 48%, transparent 74%)',
        }}
      />

      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto relative z-10 drop-shadow-[0_25px_55px_rgba(0,0,0,0.92)]"
      >
        <defs>
          {/* Madeira escura queimada (pirogravura) */}
          <linearGradient id="charredWood" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2B1B12" />
            <stop offset="45%" stopColor="#160E09" />
            <stop offset="100%" stopColor="#090604" />
          </linearGradient>

          {/* Madeira clara entalhada (miolo natural) */}
          <linearGradient id="carvedWood" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2DFC1" />
            <stop offset="55%" stopColor="#D4A36A" />
            <stop offset="100%" stopColor="#9C6B3B" />
          </linearGradient>

          {/* Haste de galho natural */}
          <linearGradient id="branchStem" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6E4E37" />
            <stop offset="50%" stopColor="#4A3423" />
            <stop offset="100%" stopColor="#8B684A" />
          </linearGradient>

          {/* Brasa viva no fornilho */}
          <radialGradient id="emberGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity="1" />
            <stop offset="30%" stopColor="#FF8C24" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#C84B11" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#C84B11" stopOpacity="0" />
          </radialGradient>

          {/* Fio de fumaça sagrada */}
          <linearGradient id="smokeRibbon" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#E2A856" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#F2EAE0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F2EAE0" stopOpacity="0" />
          </linearGradient>

          <filter id="emberBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* MANDALA DE GEOMETRIA SAGRADA / PONTOS RISCADOS AO FUNDO */}
        <g opacity="0.28" stroke="#D48C3B" strokeWidth="1">
          <circle cx="290" cy="310" r="235" strokeDasharray="3 7" />
          <circle cx="290" cy="310" r="185" />
          <circle cx="290" cy="310" r="180" strokeDasharray="1 5" />

          {/* Eixos cardeais (Encruzilhada / Cruzeiro) */}
          <line x1="290" y1="50" x2="290" y2="565" strokeOpacity="0.55" />
          <line x1="35" y1="310" x2="545" y2="310" strokeOpacity="0.55" />

          {/* Pontas de flecha nos eixos */}
          <path d="M290 50 L282 66 M290 50 L298 66" strokeWidth="1.5" />
          <path d="M290 565 L282 549 M290 565 L298 549" strokeWidth="1.5" />
          <path d="M35 310 L51 302 M35 310 L51 318" strokeWidth="1.5" />
          <path d="M545 310 L529 302 M545 310 L529 318" strokeWidth="1.5" />

          {/* Estrela de 8 pontas / Rosa dos ventos ancestral */}
          <polygon
            points="290,95 318,282 505,310 318,338 290,525 262,338 75,310 262,282"
            strokeOpacity="0.35"
            fill="none"
          />
        </g>

        {/* VOLUTAS DE FUMAÇA SUBINDO DO FORNILHO */}
        <g id="sacred-smoke">
          <path
            d="M235 235 C205 190, 268 155, 232 108 C202 70, 255 38, 238 12"
            stroke="url(#smokeRibbon)"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M250 232 C282 185, 224 142, 266 94 C295 60, 252 32, 272 10"
            stroke="url(#smokeRibbon)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* HASTE DE GALHO NATURAL ENCAIXÁVEL */}
        <g id="natural-stem">
          {/* Corpo principal do galho */}
          <path
            d="M312 374 L518 286 C526 283, 533 288, 535 296 C537 304, 532 312, 524 316 L318 408 Z"
            fill="url(#branchStem)"
            stroke="#24170E"
            strokeWidth="2"
          />
          {/* Textura rústica da casca do galho */}
          <path
            d="M348 370 L392 351 M415 342 L458 323 M365 382 L412 362 M442 346 L488 326"
            stroke="#23160D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Nó natural da madeira no galho */}
          <ellipse
            cx="426"
            cy="346"
            rx="7"
            ry="4"
            transform="rotate(-23 426 346)"
            fill="#2B1B10"
            stroke="#8B684A"
            strokeWidth="1"
          />
          {/* Ponta descascada clara (encaixe da piteira) */}
          <path
            d="M496 295 L522 285 C528 283, 534 287, 536 294 C538 301, 534 309, 527 312 L502 323 Z"
            fill="url(#carvedWood)"
            stroke="#5C3D24"
            strokeWidth="1.2"
          />
        </g>

        {/* FORNILHO ARTESANAL DE TRONCO COM PIROGRAVURA E ENTALHE */}
        <g id="carved-bowl">
          {/* Sombra projetada */}
          <ellipse cx="242" cy="462" rx="92" ry="20" fill="#000000" opacity="0.7" />

          {/* Corpo cilíndrico orgânico do tronco */}
          <path
            d="M154 258 C152 315, 155 385, 164 434 C168 454, 202 466, 242 466 C282 466, 314 454, 318 434 C326 385, 328 315, 326 258 Z"
            fill="url(#charredWood)"
            stroke="#4A3222"
            strokeWidth="2.2"
          />

          {/* Veios verticais da madeira queimada */}
          <g stroke="#3B2517" strokeWidth="1.4" strokeLinecap="round" opacity="0.8">
            <path d="M174 282 C172 335, 175 390, 180 436" />
            <path d="M192 292 C190 345, 192 400, 196 446" />
            <path d="M292 288 C294 340, 292 395, 288 444" />
            <path d="M308 278 C310 330, 308 385, 304 432" />
          </g>

          {/* Aro de encaixe da haste no tronco */}
          <ellipse
            cx="316"
            cy="392"
            rx="11"
            ry="17"
            transform="rotate(12 316 392)"
            fill="#140C07"
            stroke="#D48C3B"
            strokeWidth="1.8"
          />

          {/* ENTALHE EM BAIXO-RELEVO: ARCO E FLECHA DE OXÓSSI (COMO NA PEÇA REAL) */}
          <g
            stroke="url(#carvedWood)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Arco curvado */}
            <path d="M222 308 C276 312, 282 414, 222 422" fill="none" />
            {/* Corda do arco */}
            <line x1="222" y1="308" x2="222" y2="422" strokeWidth="3.5" />
            {/* Haste da flecha cruzando */}
            <line x1="184" y1="365" x2="288" y2="365" />
            {/* Ponta da flecha */}
            <path d="M272 351 L290 365 L272 379" fill="none" />
            {/* Penas da flecha */}
            <path d="M196 353 L182 365 L196 377" fill="none" strokeWidth="4" />
          </g>

          {/* Borda superior do fornilho (corte transversal do tronco) */}
          <ellipse
            cx="240"
            cy="258"
            rx="86"
            ry="27"
            fill="url(#carvedWood)"
            stroke="#593A22"
            strokeWidth="2"
          />

          {/* Queima característica na borda superior */}
          <path
            d="M158 254 C172 234, 235 226, 312 246"
            stroke="#24140B"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Câmara interna do fornilho */}
          <ellipse
            cx="240"
            cy="258"
            rx="56"
            ry="17"
            fill="#140B06"
            stroke="#3B2313"
            strokeWidth="2"
          />

          {/* Ervas e brasa acesa dentro do fornilho */}
          <ellipse cx="240" cy="260" rx="46" ry="12" fill="url(#emberGlow)" filter="url(#emberBlur)" />
          <g fill="#5E8C61" opacity="0.85">
            <ellipse cx="224" cy="259" rx="6" ry="2.5" transform="rotate(-12 224 259)" />
            <ellipse cx="255" cy="261" rx="7" ry="2.5" transform="rotate(15 255 261)" />
            <ellipse cx="238" cy="263" rx="5" ry="2" />
          </g>
        </g>
      </svg>

      {/* Legenda de ateliê */}
      <div className="mt-3 flex items-center justify-between text-[11px] font-mono tracking-widest text-stone-400 uppercase border-t border-amber-900/40 pt-3">
        <span>PEÇA ARTESANAL — TRONCO ENTALHADO & PIROGRAVADO</span>
        <span className="text-[#D48C3B]">MOVA O CURSOR PARA DEFUMAR</span>
      </div>
    </div>
  );
}

// ============================================================================
// 3. ACERVO DO ATELIÊ (BASEADO NAS PEÇAS REAIS DO @CACHIMBOS_AZ)
// ============================================================================
const ACERVO = [
  {
    id: 'oxossi',
    codigo: 'AZ-01',
    nome: 'Cachimbo Grande — Arco e Flecha',
    categoria: 'Sob Encomenda',
    fundamento: 'Linha de Caboclos / Oxóssi',
    detalhes:
      'Fornilho alto em tronco maciço com acabamento escurecido a fogo e entalhe profundo do arco e flecha em madeira clara. Haste de galho natural encaixável.',
    status: 'Sob encomenda',
  },
  {
    id: 'tridente',
    codigo: 'AZ-02',
    nome: 'Cachimbo Personalizado — Tridente',
    categoria: 'Sob Encomenda',
    fundamento: 'Linha de Guardiões / Exu',
    detalhes:
      'Corpo robusto com pirografia escura e tridente talhado à mão em baixo-relevo revelando o contraste natural da madeira. Câmara ampla para ervas e fumo.',
    status: 'Sob encomenda',
  },
  {
    id: 'preto-velho',
    codigo: 'AZ-03',
    nome: 'Cachimbo Clássico para Preto-Velho',
    categoria: 'Pronta Entrega',
    fundamento: 'Linha das Almas / Pretos-Velhos',
    detalhes:
      'Formato anatômico torneado artesanalmente em madeira clara com borda queimada e piteira angulada de encaixe firme. Leve, resistente e tradicional.',
    status: 'Consulte disponibilidade',
  },
  {
    id: 'rustico-grande',
    codigo: 'AZ-04',
    nome: 'Cachimbo Grande Rústico Natural',
    categoria: 'Pronta Entrega',
    fundamento: 'Uso Ritualístico e Defumação',
    detalhes:
      'Preserva a casca e os veios originais do tronco e do galho, com fornilho fundo escavado manualmente e encaixe desmontável para limpeza.',
    status: 'A pronta entrega',
  },
];

// ============================================================================
// 4. APLICAÇÃO PRINCIPAL — CACHIMBOS AZ
// ============================================================================
export default function App() {
  const [smokeEnabled, setSmokeEnabled] = useState(true);
  const [filtroCategoria, setFiltroCategoria] = useState('Todos');
  const [modalidade, setModalidade] = useState('Personalizado sob encomenda');
  const [simboloEscolhido, setSimboloEscolhido] = useState('Arco e Flecha (Caboclo / Oxóssi)');
  const [observacoes, setObservacoes] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const PHONE_DISPLAY = '(27) 99847-2737';
  const PHONE_RAW = '5527998472737';
  const INSTAGRAM_URL = 'https://www.instagram.com/cachimbos_az';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fontes editoriais cerimoniais e orgânicas
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const pecasFiltradas =
    filtroCategoria === 'Todos'
      ? ACERVO
      : ACERVO.filter((item) => item.categoria === filtroCategoria);

  const handleEncomendaWhatsApp = (e) => {
    e.preventDefault();
    const linhas = [
      'Salve, Luga! Vi o site da *Cachimbos AZ* e gostaria de conversar sobre uma peça.',
      `• *Modalidade:* ${modalidade}`,
      modalidade === 'Personalizado sob encomenda'
        ? `• *Entalhe / Fundamento:* ${simboloEscolhido}`
        : null,
      observacoes.trim() ? `• *Detalhes:* ${observacoes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="min-h-screen bg-[#0B0806] text-[#F2EAE0] relative selection:bg-[#D48C3B] selection:text-[#0B0806]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Fumaça aromática interativa */}
      <InteractiveSmokeCanvas enabled={smokeEnabled} />

      {/* Controle flutuante discreto da fumaça */}
      <button
        type="button"
        onClick={() => setSmokeEnabled((prev) => !prev)}
        className="fixed bottom-5 left-5 z-30 flex items-center gap-2 px-3.5 py-2 bg-[#140E0A]/90 hover:bg-[#1E150F] border border-amber-900/50 text-stone-300 hover:text-[#F2EAE0] text-[11px] font-mono uppercase tracking-wider transition-all backdrop-blur-md cursor-pointer rounded-sm"
      >
        {smokeEnabled ? (
          <>
            <EyeOff className="w-3.5 h-3.5 text-[#D48C3B]" />
            <span>Pausar fumaça</span>
          </>
        ) : (
          <>
            <Eye className="w-3.5 h-3.5 text-[#5E8C61]" />
            <span>Ativar fumaça</span>
          </>
        )}
      </button>

      {/* ====================================================================
          CABEÇALHO DE ATELIÊ
      ==================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-30 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0806]/92 backdrop-blur-md border-b border-amber-900/30 py-3.5'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3 group">
            <span className="w-2.5 h-2.5 rotate-45 bg-[#D48C3B] group-hover:scale-125 transition-transform" />
            <span
              className="text-lg md:text-xl font-bold tracking-[0.14em] uppercase text-[#F2EAE0]"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              Cachimbos AZ
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-stone-400">
            <a href="#fundamento" className="hover:text-[#D48C3B] transition-colors">
              O Feitio
            </a>
            <a href="#acervo" className="hover:text-[#D48C3B] transition-colors">
              Acervo
            </a>
            <a href="#encomenda" className="hover:text-[#D48C3B] transition-colors">
              Encomendar
            </a>
          </nav>

          <a
            href={`https://wa.me/${PHONE_RAW}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[#D48C3B] hover:bg-[#E29D4D] text-[#0B0806] text-xs font-mono font-bold uppercase tracking-wider transition-colors rounded-sm"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>
      </header>

      {/* ====================================================================
          HERO — ABERTURA EDITORIAL E ESPIRITUAL
      ==================================================================== */}
      <section
        id="inicio"
        className="relative z-20 min-h-screen flex items-center pt-24 pb-16 border-b border-amber-900/25"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Texto Principal */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-[#D48C3B]">
                <Leaf className="w-3.5 h-3.5 text-[#5E8C61]" />
                <span>Luiz Gabriel (Luga) • Ateliê Artesanal</span>
              </div>

              <h1
                className="text-5xl sm:text-6xl md:text-7xl xl:text-[84px] font-bold uppercase leading-[0.96] tracking-wide text-[#F2EAE0]"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                CACHIMBOS
                <br />
                <span className="text-[#D48C3B]">AZ</span>
              </h1>

              <p className="max-w-xl text-base md:text-lg text-stone-300 font-light leading-relaxed border-l-2 border-[#D48C3B] pl-5">
                Cachimbos artesanais em madeira natural, entalhados e pirografados à mão.
                Peças personalizadas sob encomenda e modelos simples a pronta entrega —
                <span className="text-[#8AB88D] italic"> sempre em progresso...</span>
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#encomenda"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-[#D48C3B] hover:bg-[#E29D4D] text-[#0B0806] font-mono text-xs font-bold uppercase tracking-widest transition-all rounded-sm"
                >
                  <span>Encomendar Peça</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-4 bg-transparent hover:bg-[#17110C] border border-amber-900/50 text-[#F2EAE0] font-mono text-xs uppercase tracking-widest transition-colors rounded-sm"
                >
                  <span>@cachimbos_az</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D48C3B]" />
                </a>
              </div>

              {/* Pilares rápidos */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-amber-900/25 max-w-lg">
                <div>
                  <div className="text-[11px] font-mono text-stone-500 uppercase">Feitio</div>
                  <div className="text-sm font-medium text-[#F2EAE0] mt-1">100% Manual</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-stone-500 uppercase">Personalização</div>
                  <div className="text-sm font-medium text-[#D48C3B] mt-1">Pontos & Entalhes</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-stone-500 uppercase">WhatsApp</div>
                  <div className="text-sm font-medium text-stone-300 mt-1">{PHONE_DISPLAY}</div>
                </div>
              </div>
            </div>

            {/* Ilustração Técnica do Cachimbo */}
            <div className="lg:col-span-5">
              <SacredPipeArtwork />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO I — O FEITIO E A ESPIRITUALIDADE
      ==================================================================== */}
      <section
        id="fundamento"
        className="relative z-20 py-24 md:py-32 border-b border-amber-900/25 bg-[#0E0A07]/85"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D48C3B] block mb-3">
                I. O Feitio
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold uppercase tracking-wide text-[#F2EAE0]"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                Da Mata ao Fornilho
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <p className="text-xl md:text-2xl text-stone-200 font-light leading-relaxed">
                Cada cachimbo nasce do respeito à natureza da madeira. Troncos e galhos
                selecionados são escavados, queimados no fogo e entalhados manualmente pelo
                Luga, carregando o axé, a firmeza e a identidade de cada fundamento.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-amber-900/30">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#D48C3B] font-mono text-xs uppercase tracking-wider">
                    <Flame className="w-4 h-4" />
                    <span>Pirogravura & Entalhe</span>
                  </div>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    Queima controlada na superfície do tronco e talhe em baixo-relevo de
                    arcos, flechas, tridentes e símbolos sagrados.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#5E8C61] font-mono text-xs uppercase tracking-wider">
                    <Leaf className="w-4 h-4" />
                    <span>Madeira & Galho Natural</span>
                  </div>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    Hastes de galhos naturais encaixáveis e desmontáveis, facilitando a
                    limpeza e mantendo a estética rústica autêntica.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#D48C3B] font-mono text-xs uppercase tracking-wider">
                    <Compass className="w-4 h-4" />
                    <span>Sob Encomenda</span>
                  </div>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    Peças feitas sob medida conforme o tamanho do fornilho e o elemento
                    pedido para o seu trabalho ou coleção.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO II — ACERVO E MODELOS DO ATELIÊ
      ==================================================================== */}
      <section
        id="acervo"
        className="relative z-20 py-24 md:py-32 border-b border-amber-900/25"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D48C3B] block mb-3">
                II. Acervo & Modelos
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold uppercase tracking-wide text-[#F2EAE0]"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                Trabalhos do Ateliê
              </h2>
            </div>

            {/* Filtros */}
            <div className="flex flex-wrap gap-2">
              {['Todos', 'Sob Encomenda', 'Pronta Entrega'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFiltroCategoria(cat)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer rounded-sm ${
                    filtroCategoria === cat
                      ? 'border-[#D48C3B] bg-[#D48C3B] text-[#0B0806] font-bold'
                      : 'border-amber-900/40 bg-[#120C08] text-stone-400 hover:border-amber-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Peças */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pecasFiltradas.map((peca) => (
              <div
                key={peca.id}
                onClick={() => {
                  setModalidade(
                    peca.categoria === 'Sob Encomenda'
                      ? 'Personalizado sob encomenda'
                      : 'Simples a pronta entrega'
                  );
                  setObservacoes(`Interesse no modelo: ${peca.nome}`);
                  document.getElementById('encomenda')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group p-7 md:p-8 bg-[#120C08]/90 hover:bg-[#18100B] border border-amber-900/35 hover:border-[#D48C3B]/70 transition-all cursor-pointer flex flex-col justify-between gap-6 rounded-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#D48C3B]">{peca.codigo}</span>
                    <span
                      className={`px-2.5 py-0.5 border text-[11px] uppercase ${
                        peca.categoria === 'Sob Encomenda'
                          ? 'border-[#D48C3B]/40 text-[#D48C3B] bg-[#D48C3B]/10'
                          : 'border-[#5E8C61]/40 text-[#8AB88D] bg-[#5E8C61]/10'
                      }`}
                    >
                      {peca.status}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-stone-500 mb-1">
                      {peca.fundamento}
                    </div>
                    <h3
                      className="text-2xl font-bold text-[#F2EAE0] group-hover:text-[#D48C3B] transition-colors"
                      style={{ fontFamily: "'Cinzel', serif" }}
                    >
                      {peca.nome}
                    </h3>
                  </div>

                  <p className="text-sm text-stone-400 leading-relaxed">{peca.detalhes}</p>
                </div>

                <div className="pt-4 border-t border-amber-900/25 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-stone-300 group-hover:text-[#D48C3B]">
                  <span>Solicitar este modelo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO III — ENCOMENDAS E CONTATO DIRETO
      ==================================================================== */}
      <section id="encomenda" className="relative z-20 py-24 md:py-32 bg-[#0E0A07]/95">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contato */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D48C3B] block">
                III. Encomendas
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold uppercase tracking-wide text-[#F2EAE0]"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                Fale Direto Com o Luga
              </h2>
              <p className="text-stone-400 leading-relaxed">
                Quer encomendar um cachimbo grande personalizado com o ponto da sua
                entidade ou consultar os modelos simples disponíveis a pronta entrega?
                Monte sua mensagem ao lado e envie direto no WhatsApp.
              </p>

              <div className="pt-4 space-y-5 border-t border-amber-900/30">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500">
                    WhatsApp — Luiz Gabriel (Luga)
                  </div>
                  <a
                    href={`https://wa.me/${PHONE_RAW}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl md:text-3xl font-mono font-bold text-[#D48C3B] hover:underline mt-1 inline-block"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-stone-500">
                    Acompanhe as novas peças
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-stone-200 hover:text-[#D48C3B] mt-1 inline-flex items-center gap-2 font-mono"
                  >
                    <Feather className="w-4 h-4 text-[#5E8C61]" />
                    <span>instagram.com/cachimbos_az</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Formulário */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleEncomendaWhatsApp}
                className="bg-[#120C08] border border-amber-900/40 p-6 md:p-10 space-y-6 rounded-sm"
              >
                <div className="flex items-center justify-between border-b border-amber-900/30 pb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-stone-400">
                    Pedido Artesanal • Cachimbos AZ
                  </span>
                  <Sparkles className="w-4 h-4 text-[#D48C3B]" />
                </div>

                {/* Modalidade */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-300">
                    1. O que você procura?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Personalizado sob encomenda', 'Simples a pronta entrega'].map(
                      (opcao) => (
                        <button
                          key={opcao}
                          type="button"
                          onClick={() => setModalidade(opcao)}
                          className={`text-left px-4 py-3.5 border text-xs font-mono transition-all cursor-pointer rounded-sm ${
                            modalidade === opcao
                              ? 'border-[#D48C3B] bg-[#D48C3B]/15 text-[#F2EAE0]'
                              : 'border-amber-900/35 bg-[#0B0806] text-stone-400 hover:border-amber-700'
                          }`}
                        >
                          {opcao}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Símbolo / Entalhe (se for personalizado) */}
                {modalidade === 'Personalizado sob encomenda' && (
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-stone-300">
                      2. Símbolo ou Entalhe Desejado
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        'Arco e Flecha (Caboclo / Oxóssi)',
                        'Tridente (Exu / Guardião)',
                        'Cruzeiro / Preto-Velho',
                        'Outro símbolo personalizado',
                      ].map((simbolo) => (
                        <button
                          key={simbolo}
                          type="button"
                          onClick={() => setSimboloEscolhido(simbolo)}
                          className={`text-left px-3.5 py-2.5 border text-xs font-mono transition-all cursor-pointer rounded-sm ${
                            simboloEscolhido === simbolo
                              ? 'border-[#5E8C61] bg-[#5E8C61]/15 text-[#F2EAE0]'
                              : 'border-amber-900/30 bg-[#0B0806] text-stone-400 hover:border-amber-800'
                          }`}
                        >
                          {simbolo}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Observações */}
                <div className="space-y-2">
                  <label
                    htmlFor="obs"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-300"
                  >
                    {modalidade === 'Personalizado sob encomenda' ? '3.' : '2.'} Detalhes da
                    peça (tamanho do fornilho, haste reta ou curva, etc.)
                  </label>
                  <textarea
                    id="obs"
                    rows={3}
                    value={observacoes}
                    onChange={(e) => setObservacoes(e.target.value)}
                    placeholder="Ex: Quero um cachimbo grande escuro com entalhe e haste de galho natural..."
                    className="w-full px-4 py-3 bg-[#0B0806] border border-amber-900/40 focus:border-[#D48C3B] focus:outline-none text-sm text-[#F2EAE0] placeholder:text-stone-600 resize-none rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-[#D48C3B] hover:bg-[#E29D4D] text-[#0B0806] font-mono text-xs font-bold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-3 cursor-pointer rounded-sm"
                >
                  <span>Chamar no WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          RODAPÉ OFICIAL
      ==================================================================== */}
      <footer className="relative z-20 py-10 border-t border-amber-900/30 bg-[#070504]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-400">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rotate-45 bg-[#D48C3B]" />
            <span
              className="text-[#F2EAE0] font-bold uppercase tracking-wider"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              Cachimbos AZ — Luiz Gabriel (Luga)
            </span>
          </div>

          <div className="text-center text-[#8AB88D]">
            Cachimbos artesanais • Sempre em progresso...🌿
          </div>

          <a
            href={`https://wa.me/${PHONE_RAW}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D48C3B] hover:underline font-bold"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </footer>
    </div>
  );
}