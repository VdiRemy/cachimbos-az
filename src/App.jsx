import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Phone,
  Leaf,
  Flame,
  Sparkles,
  Check,
  Compass,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

// ============================================================================
// 1. LOGOTIPO OFICIAL DO ATELIÊ — CACHIMBOS AZ (MONOLITO ENTALHADO + OFÁ)
// ============================================================================
function CachimbosAZLogo({ size = 'md' }) {
  const isLarge = size === 'lg';
  return (
    <div className="inline-flex items-center gap-3.5 select-none">
      <div
        className={`relative flex items-center justify-center rounded-full border border-[#C88A36]/50 bg-[#140D09] shadow-[0_0_25px_rgba(200,138,54,0.2)] ${
          isLarge ? 'w-14 h-14' : 'w-10 h-10'
        }`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={isLarge ? 'w-10 h-10' : 'w-7 h-7'}
        >
          {/* Aro interno pontilhado (ponto riscado) */}
          <circle
            cx="32"
            cy="32"
            r="27"
            stroke="#C88A36"
            strokeWidth="1"
            strokeDasharray="2 3"
            opacity="0.6"
          />
          {/* Arco de Oxóssi */}
          <path
            d="M21 15 C37 18, 37 46, 21 49"
            stroke="#E5B567"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Corda do arco */}
          <line
            x1="21"
            y1="15"
            x2="21"
            y2="49"
            stroke="#C88A36"
            strokeWidth="1.2"
            opacity="0.7"
          />
          {/* Flecha horizontal (Ofá) */}
          <line
            x1="11"
            y1="32"
            x2="52"
            y2="32"
            stroke="#F4ECE1"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M45 26 L53 32 L45 38"
            stroke="#F4ECE1"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Folha de erva sagrada */}
          <path
            d="M36 22 C41 16, 48 16, 49 21 C44 24, 39 24, 36 22 Z"
            fill="#5E8C61"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-2">
          <span
            className={`tracking-[0.08em] text-[#F4ECE1] ${
              isLarge ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'
            }`}
            style={{ fontFamily: "'Uncial Antiqua', serif" }}
          >
            Cachimbos
          </span>
          <span
            className={`font-bold tracking-widest text-[#D48C3B] ${
              isLarge ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'
            }`}
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            AZ
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.28em] text-stone-400 mt-1">
          Ateliê Luiz Gabriel
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 2. CANVAS DE FUMAÇA APENAS NO CLIQUE + DISPARO DE FLECHA DE OXÓSSI NOS BOTÕES
// ============================================================================
function SpiritualInteractionCanvas() {
  const canvasRef = useRef(null);
  const smokePuffsRef = useRef([]);
  const arrowsRef = useRef([]);
  const sparksRef = useRef([]);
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
    // Dispara baforada de fumaça no ponto clicado
    const spawnClickSmoke = (x, y) => {
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
        const speed = 0.3 + Math.random() * 1.1;
        smokePuffsRef.current.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 12,
          vx: Math.cos(angle) * speed * 0.7,
          vy: -0.7 - Math.random() * 1.3,
          radius: 12 + Math.random() * 16,
          growth: 0.32 + Math.random() * 0.25,
          alpha: 0.24 + Math.random() * 0.12,
          decay: 0.0024 + Math.random() * 0.0015,
          wobble: Math.random() * Math.PI * 2,
        });
      }
    };

    // Dispara flecha luminosa espiritual atravessando o botão clicado
    const spawnSacredArrow = (targetX, targetY) => {
      const fromLeft = targetX >= window.innerWidth * 0.45;
      const startX = fromLeft ? -140 : window.innerWidth + 140;
      const startY = targetY + (Math.random() * 120 - 60);
      const angle = Math.atan2(targetY - startY, targetX - startX);
      const speed = 34;

      arrowsRef.current.push({
        x: startX,
        y: startY,
        targetX,
        targetY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        angle,
        length: 130,
        alpha: 1,
        hit: false,
      });
    };

    const handleGlobalClick = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const clickedButton = e.target.closest('button, a');

      // Sempre solta fumaça no clique
      spawnClickSmoke(x, y);

      // Se clicou em um botão ou link, dispara a flecha de Oxóssi
      if (clickedButton) {
        const rect = clickedButton.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        spawnSacredArrow(cx, cy);
      }
    };

    window.addEventListener('pointerdown', handleGlobalClick);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // 1. Renderiza fumaça dos cliques
      for (let i = smokePuffsRef.current.length - 1; i >= 0; i--) {
        const p = smokePuffsRef.current[i];
        p.wobble += 0.025;
        p.x += p.vx + Math.sin(p.wobble) * 0.55;
        p.y += p.vy;
        p.radius += p.growth;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          smokePuffsRef.current.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(235, 224, 208, ${p.alpha})`);
        grad.addColorStop(0.5, `rgba(196, 152, 96, ${p.alpha * 0.42})`);
        grad.addColorStop(1, 'rgba(12, 8, 6, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Renderiza flechas espirituais nos botões
      for (let i = arrowsRef.current.length - 1; i >= 0; i--) {
        const a = arrowsRef.current[i];
        a.x += a.vx;
        a.y += a.vy;

        const distToTarget = Math.hypot(a.targetX - a.x, a.targetY - a.y);
        if (!a.hit && distToTarget < 42) {
          a.hit = true;
          // Estilhaços de luz verde-mata e ouro no impacto do botão
          for (let k = 0; k < 16; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 1.5 + Math.random() * 5;
            sparksRef.current.push({
              x: a.targetX,
              y: a.targetY,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              life: 1,
              isGreen: k % 2 === 0,
            });
          }
        }

        if (a.hit) {
          a.alpha -= 0.065;
        }

        if (
          a.alpha <= 0 ||
          a.x < -300 ||
          a.x > window.innerWidth + 300
        ) {
          arrowsRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.angle);
        ctx.globalAlpha = Math.max(0, a.alpha);

        // Rastro luminoso da flecha
        const trailGrad = ctx.createLinearGradient(-a.length, 0, 12, 0);
        trailGrad.addColorStop(0, 'rgba(94, 140, 97, 0)');
        trailGrad.addColorStop(0.5, 'rgba(212, 140, 59, 0.65)');
        trailGrad.addColorStop(1, 'rgba(255, 244, 214, 1)');

        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-a.length, 0);
        ctx.lineTo(10, 0);
        ctx.stroke();

        // Ponta de flecha triangular (Ofá)
        ctx.fillStyle = '#FFF4D6';
        ctx.shadowColor = '#D48C3B';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.lineTo(2, -6);
        ctx.lineTo(5, 0);
        ctx.lineTo(2, 6);
        ctx.closePath();
        ctx.fill();

        // Penas traseiras verde-mata
        ctx.strokeStyle = '#6FA873';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-a.length + 14, 0);
        ctx.lineTo(-a.length + 4, -6);
        ctx.moveTo(-a.length + 14, 0);
        ctx.lineTo(-a.length + 4, 6);
        ctx.stroke();

        ctx.restore();
      }

      // 3. Partículas de impacto da flecha
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.045;

        if (s.life <= 0) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.isGreen ? '#78B87D' : '#F2C16B';
        ctx.shadowColor = s.isGreen ? '#5E8C61' : '#D48C3B';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointerdown', handleGlobalClick);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}

// ============================================================================
// 3. CATÁLOGO REAL DO ATELIÊ (USANDO AS FOTOS TRATADAS EM /public/pecas/)
// ============================================================================
const PECAS_REAIS = [
  {
    id: 'arco-flecha',
    codigo: 'PEÇA 01',
    titulo: 'Cachimbo Grande — Arco e Flecha',
    linha: 'Personalizado Sob Encomenda',
    imagem: '/pecas/arco-flecha.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Tronco maciço escurecido a fogo com entalhe profundo do Arco e Flecha de Oxóssi em madeira clara e haste rústica encaixável.',
    especificacoes: ['Fornilho Grande', 'Pirogravura + Talhe Manual', 'Haste Desmontável'],
  },
  {
    id: 'tridente',
    codigo: 'PEÇA 02',
    titulo: 'Cachimbo Personalizado — Tridente',
    linha: 'Personalizado Sob Encomenda',
    imagem: '/pecas/tridente.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Corpo robusto queimado artesanalmente com o ponto do Tridente esculpido em baixo-relevo e câmara ampla para ervas e fumo.',
    especificacoes: ['Entalhe em Baixo-Relevo', 'Acabamento Queimado', 'Feito sob Medida'],
  },
  {
    id: 'preto-velho',
    codigo: 'PEÇA 03',
    titulo: 'Cachimbo Clássico — Preto-Velho',
    linha: 'Linha Tradicional',
    imagem: '/pecas/preto-velho.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Madeira clara torneada com ergonomia tradicional, borda selada a fogo e piteira angulada de encaixe firme e leve.',
    especificacoes: ['Madeira Clara Natural', 'Encaixe Angulado', 'Consulte Disponibilidade'],
  },
  {
    id: 'rustico-grande',
    codigo: 'PEÇA 04',
    titulo: 'Cachimbo Grande Rústico Natural',
    linha: 'Simples a Pronta Entrega',
    imagem: '/pecas/rustico-grande.jpg',
    fallbackImg:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Preserva a casca bruta e os veios originais do tronco com fornilho fundo escavado à mão e haste longa de galho natural.',
    especificacoes: ['Casca Natural Preservada', 'Fornilho Fundo', 'A Pronta Entrega'],
  },
];

// ============================================================================
// 4. APLICAÇÃO PRINCIPAL — CACHIMBOS AZ
// ============================================================================
export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tipoPedido, setTipoPedido] = useState('Personalizado sob encomenda');
  const [entalheDesejado, setEntalheDesejado] = useState('Arco e Flecha');
  const [detalhesPedido, setDetalhesPedido] = useState('');
  const [imgErrors, setImgErrors] = useState({});

  const PHONE_DISPLAY = '(27) 99847-2737';
  const PHONE_RAW = '5527998472737';
  const INSTAGRAM_URL = 'https://www.instagram.com/cachimbos_az';

  // Carrega fontes autorais: Uncial Antiqua + Cormorant Garamond + Space Grotesk
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Space+Grotesk:wght@300;400;500;600&family=Uncial+Antiqua&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const pecaAtual = PECAS_REAIS[activeIndex];

  const nextPeca = () =>
    setActiveIndex((prev) => (prev + 1) % PECAS_REAIS.length);
  const prevPeca = () =>
    setActiveIndex((prev) => (prev - 1 + PECAS_REAIS.length) % PECAS_REAIS.length);

  const handleEnviarWhatsApp = (e) => {
    e.preventDefault();
    const msg = [
      'Salve, Luga! Vim pelo site da *Cachimbos AZ* e quero encomendar uma peça:',
      `• *Modalidade:* ${tipoPedido}`,
      tipoPedido === 'Personalizado sob encomenda'
        ? `• *Entalhe / Símbolo:* ${entalheDesejado}`
        : null,
      detalhesPedido.trim() ? `• *Observações:* ${detalhesPedido.trim()}` : null,
    ].filter(Boolean);

    window.open(
      `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(msg.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className="min-h-screen bg-[#0C0806] text-[#F4ECE1] relative overflow-x-hidden selection:bg-[#D48C3B] selection:text-[#0C0806]"
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* Textura orgânica sutil de madeira e iluminação de ateliê */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 z-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(212, 140, 59, 0.16) 0%, transparent 55%), radial-gradient(circle at 85% 80%, rgba(94, 140, 97, 0.1) 0%, transparent 45%)',
        }}
      />

      {/* Efeito de Fumaça no Clique + Flecha Espiritual nos Botões */}
      <SpiritualInteractionCanvas />

      {/* ====================================================================
          BARRA SUPERIOR DO ATELIÊ
      ==================================================================== */}
      <header className="relative z-20 border-b border-[#2A1D15] bg-[#0C0806]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between gap-4">
          <a href="#topo">
            <CachimbosAZLogo />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-stone-400">
            <a href="#vitrine" className="hover:text-[#D48C3B] transition-colors">
              Peças Reais
            </a>
            <a href="#ritual" className="hover:text-[#D48C3B] transition-colors">
              O Feitio
            </a>
            <a href="#encomendar" className="hover:text-[#D48C3B] transition-colors">
              Encomendar
            </a>
          </nav>

          <a
            href={`https://wa.me/${PHONE_RAW}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1C130D] hover:bg-[#D48C3B] text-[#E5B567] hover:text-[#0C0806] border border-[#D48C3B]/40 text-xs font-medium tracking-wider transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>
      </header>

      {/* ====================================================================
          HERO CENTRALIZADO + PALCO DAS PEÇAS REAIS TRATADAS
      ==================================================================== */}
      <section id="topo" className="relative z-10 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          {/* Cabeçalho Poético Central */}
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17100B] border border-[#36251A] text-xs tracking-[0.2em] uppercase text-[#8AB88D]">
              <Leaf className="w-3.5 h-3.5" />
              <span>Sempre em progresso... 🌿</span>
            </div>

            <h1
              className="text-4xl sm:text-6xl md:text-7xl leading-[1.05] text-[#F4ECE1]"
              style={{ fontFamily: "'Uncial Antiqua', serif" }}
            >
              Madeira, Fogo e{' '}
              <span className="text-[#D48C3B] block sm:inline">Fundamento</span>
            </h1>

            <p
              className="text-lg md:text-2xl text-stone-300 italic max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              “Cachimbos artesanais feitos à mão por Luiz Gabriel (Luga) — peças
              personalizadas sob encomenda com entalhes sagrados e modelos simples a
              pronta entrega.”
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#encomendar"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D48C3B] hover:bg-[#E59E4C] text-[#0C0806] text-xs font-semibold uppercase tracking-[0.18em] transition-all shadow-[0_10px_30px_rgba(212,140,59,0.25)]"
              >
                <span>Fazer Encomenda</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#150E0A] hover:bg-[#1F150F] border border-[#38261B] text-[#F4ECE1] text-xs uppercase tracking-[0.18em] transition-all"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-[#D48C3B]"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@cachimbos_az</span>
              </a>
            </div>

            <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500 pt-1">
              Clique em qualquer ponto da tela para soltar fumaça • Clique nos botões para disparar a flecha
            </p>
          </div>

          {/* ================================================================
              VITRINE INTERATIVA DO ACERVO REAL (FOTOS TRATADAS)
          ================================================================ */}
          <div id="vitrine" className="mt-16 md:mt-20">
            <div className="rounded-2xl border border-[#2E2017] bg-[#120C08]/95 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Fotografia Tratada em Alta Definição */}
                <div className="lg:col-span-7 relative bg-[#090604] aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden group">
                  <img
                    src={
                      imgErrors[pecaAtual.id]
                        ? pecaAtual.fallbackImg
                        : pecaAtual.imagem
                    }
                    alt={pecaAtual.titulo}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [pecaAtual.id]: true }))
                    }
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Vinheta cinematográfica sobre a foto */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0806] via-transparent to-black/25 pointer-events-none" />

                  {/* Controles de navegação das peças */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                    <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#D48C3B]/40 text-[11px] uppercase tracking-widest text-[#E5B567]">
                      {pecaAtual.codigo} • {pecaAtual.linha}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={prevPeca}
                        aria-label="Peça anterior"
                        className="w-10 h-10 rounded-full bg-black/75 hover:bg-[#D48C3B] text-[#F4ECE1] hover:text-[#0C0806] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextPeca}
                        aria-label="Próxima peça"
                        className="w-10 h-10 rounded-full bg-black/75 hover:bg-[#D48C3B] text-[#F4ECE1] hover:text-[#0C0806] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ficha Técnica Artesanal da Peça Selecionada */}
                <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-[#2A1D15]">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.22em] text-[#8AB88D]">
                        Acervo Oficial do Luga
                      </span>
                      <span className="text-xs text-stone-500">
                        {activeIndex + 1} / {PECAS_REAIS.length}
                      </span>
                    </div>

                    <h2
                      className="text-2xl md:text-3xl font-bold text-[#F4ECE1] leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {pecaAtual.titulo}
                    </h2>

                    <p className="text-sm text-stone-300 leading-relaxed">
                      {pecaAtual.descricao}
                    </p>

                    <div className="space-y-2 pt-2">
                      {pecaAtual.especificacoes.map((spec) => (
                        <div
                          key={spec}
                          className="flex items-center gap-2.5 text-xs text-stone-300"
                        >
                          <span className="w-1.5 h-1.5 rotate-45 bg-[#D48C3B]" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Miniaturas de seleção rápida + Botão de encomenda */}
                  <div className="space-y-4 pt-4 border-t border-[#261A12]">
                    <div className="grid grid-cols-4 gap-2">
                      {PECAS_REAIS.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            idx === activeIndex
                              ? 'border-[#D48C3B] scale-105'
                              : 'border-transparent opacity-50 hover:opacity-85'
                          }`}
                        >
                          <img
                            src={
                              imgErrors[item.id] ? item.fallbackImg : item.imagem
                            }
                            alt={item.titulo}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setTipoPedido(
                          pecaAtual.linha.includes('Pronta')
                            ? 'Simples a pronta entrega'
                            : 'Personalizado sob encomenda'
                        );
                        setDetalhesPedido(`Gostei do modelo: ${pecaAtual.titulo}`);
                        document
                          .getElementById('encomendar')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full py-3.5 px-5 rounded-full bg-[#1F150E] hover:bg-[#D48C3B] text-[#E5B567] hover:text-[#0C0806] border border-[#D48C3B]/50 text-xs font-semibold uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Encomendar Esse Modelo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO DO PROCESSO ARTESANAL (3 PILARES DO FEITIO)
      ==================================================================== */}
      <section
        id="ritual"
        className="relative z-10 py-20 border-y border-[#261A12] bg-[#100A07]/90"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D48C3B]">
              Como cada peça nasce
            </span>
            <h2
              className="text-3xl md:text-4xl text-[#F4ECE1] mt-2"
              style={{ fontFamily: "'Uncial Antiqua', serif" }}
            >
              O Caminho da Madeira
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-[#150E0A] border border-[#2B1D14] space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#5E8C61]/15 border border-[#5E8C61]/40 flex items-center justify-center text-[#8AB88D]">
                <Leaf className="w-5 h-5" />
              </div>
              <h3
                className="text-2xl font-bold text-[#F4ECE1]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                1. Colheita &amp; Escolha
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                Troncos firmes e galhos naturais selecionados para suportar a queima
                sem rachar, mantendo a alma rústica da madeira.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#150E0A] border border-[#2B1D14] space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#D48C3B]/15 border border-[#D48C3B]/40 flex items-center justify-center text-[#D48C3B]">
                <Flame className="w-5 h-5" />
              </div>
              <h3
                className="text-2xl font-bold text-[#F4ECE1]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                2. Fogo &amp; Pirogravura
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                O fornilho é escavado e selado no fogo, ganhando o tom escuro intenso que
                protege a peça e destaca os veios naturais.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#150E0A] border border-[#2B1D14] space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#D48C3B]/15 border border-[#D48C3B]/40 flex items-center justify-center text-[#E5B567]">
                <Compass className="w-5 h-5" />
              </div>
              <h3
                className="text-2xl font-bold text-[#F4ECE1]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                3. Entalhe de Fundamento
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                Arcos, flechas, tridentes ou pontos riscados talhados à mão sob encomenda,
                revelando o contraste claro do miolo da madeira.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BALCÃO DE ENCOMENDAS DIRETO PARA O WHATSAPP DO LUGA
      ==================================================================== */}
      <section id="encomendar" className="relative z-10 py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <div className="rounded-3xl border border-[#332318] bg-[#130C08]/95 p-7 md:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
            <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
              <Sparkles className="w-6 h-6 text-[#D48C3B] mx-auto" />
              <h2
                className="text-3xl md:text-4xl text-[#F4ECE1]"
                style={{ fontFamily: "'Uncial Antiqua', serif" }}
              >
                Encomende Sua Peça
              </h2>
              <p className="text-sm text-stone-400">
                Escolha entre modelos personalizados sob encomenda ou cachimbos simples a
                pronta entrega e fale direto com o Luiz Gabriel no WhatsApp.
              </p>
            </div>

            <form onSubmit={handleEnviarWhatsApp} className="space-y-6">
              {/* Modalidade */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    titulo: 'Personalizado sob encomenda',
                    sub: 'Com entalhe de ponto, arco, tridente ou medida especial',
                  },
                  {
                    titulo: 'Simples a pronta entrega',
                    sub: 'Modelos rústicos ou tradicionais disponíveis no ateliê',
                  },
                ].map((item) => {
                  const active = tipoPedido === item.titulo;
                  return (
                    <button
                      key={item.titulo}
                      type="button"
                      onClick={() => setTipoPedido(item.titulo)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#D48C3B] bg-[#D48C3B]/12'
                          : 'border-[#2A1D15] bg-[#0D0806] hover:border-[#4A3324]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm font-medium text-[#F4ECE1]">
                        <span>{item.titulo}</span>
                        {active && <Check className="w-4 h-4 text-[#D48C3B]" />}
                      </div>
                      <p className="text-xs text-stone-400 mt-1">{item.sub}</p>
                    </button>
                  );
                })}
              </div>

              {/* Escolha do símbolo quando for personalizado */}
              {tipoPedido === 'Personalizado sob encomenda' && (
                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.18em] text-stone-300">
                    Qual símbolo ou linha deseja entalhar?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Arco e Flecha',
                      'Tridente',
                      'Preto-Velho / Cruzeiro',
                      'Outro Ponto Riscado',
                    ].map((simbolo) => (
                      <button
                        key={simbolo}
                        type="button"
                        onClick={() => setEntalheDesejado(simbolo)}
                        className={`px-4 py-2 rounded-full text-xs border transition-all cursor-pointer ${
                          entalheDesejado === simbolo
                            ? 'border-[#8AB88D] bg-[#5E8C61]/20 text-[#F4ECE1]'
                            : 'border-[#2A1D15] bg-[#0D0806] text-stone-400 hover:border-stone-600'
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
                  htmlFor="detalhes"
                  className="block text-xs uppercase tracking-[0.18em] text-stone-300"
                >
                  Detalhes do pedido (opcional)
                </label>
                <textarea
                  id="detalhes"
                  rows={3}
                  value={detalhesPedido}
                  onChange={(e) => setDetalhesPedido(e.target.value)}
                  placeholder="Ex: Quero um cachimbo grande escuro com haste de galho natural..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#0D0806] border border-[#2A1D15] focus:border-[#D48C3B] focus:outline-none text-sm text-[#F4ECE1] placeholder:text-stone-600 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-[#D48C3B] hover:bg-[#E59E4C] text-[#0C0806] text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_12px_35px_rgba(212,140,59,0.28)]"
              >
                <span>Enviar Pedido para o Luga ({PHONE_DISPLAY})</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ====================================================================
          RODAPÉ
      ==================================================================== */}
      <footer className="relative z-10 py-10 border-t border-[#241811] bg-[#080504]">
        <div className="max-w-6xl mx-auto px-5 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <CachimbosAZLogo />

          <p className="text-xs text-stone-400 text-center">
            Cachimbos artesanais, personalizados sob encomenda, simples a pronta entrega •
            Sempre em progresso... 🌿
          </p>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-300 hover:text-[#D48C3B] transition-colors"
            >
              @cachimbos_az
            </a>
            <span className="text-stone-700">•</span>
            <a
              href={`https://wa.me/${PHONE_RAW}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D48C3B] font-medium hover:underline"
            >
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}