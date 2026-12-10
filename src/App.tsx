'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, ArrowRight, CodeXml as Github, ContactRound as Linkedin, Sun, Moon, Menu, X, Database, Sparkles, Code2, ShieldCheck, GraduationCap, Award, MapPin, Check, MessageCircle, AudioLines, Network } from 'lucide-react';

const links = {
  github: 'https://github.com/jhsribeiro',
  linkedin: 'https://www.linkedin.com/in/jhiovanaribeiro/',
  certificates: 'https://drive.google.com/drive/folders/1EBP5fzGm2ZcRvnsKfFjZtguqrEA8q0Qs?usp=sharing',
};
const categories = ['Todos', 'IA & LLMs', 'Engenharia de Dados', 'Machine Learning', 'Back-end & APIs'];
const projects = [
  {
    title: 'RemedIA', subtitle: 'SUS Cidadão', categories: ['IA & LLMs', 'Engenharia de Dados'],
    description: 'Da documentação oficial à informação acessível. Um sistema RAG com rastreabilidade, avaliação e cuidado com dados sensíveis.',
    metric: '96,3%', metricLabel: 'Hit@5 no conjunto dev', icon: Sparkles, color: 'orange',
    stack: ['Python', 'ChromaDB', 'Gemini', 'RAG Híbrido'],
    problem: 'Transformar documentos oficiais do SUS em respostas úteis e rastreáveis, reduzindo a dificuldade de localizar informações e preservando dados pessoais.',
    solution: 'Pipeline auditável nas camadas raw, bronze, silver e gold. Ingestão de 20 documentos oficiais (366 páginas), segmentados em 2.728 chunks. Recuperação lexical, vetorial e híbrida com ChromaDB e geração com Gemini.',
    results: 'Hit@5 de 96,3% no conjunto de desenvolvimento. Avaliação com golden set de 120 casos e métricas BLEU/ROUGE, com proteção LGPD. O resultado é específico do conjunto dev, não uma garantia em produção.',
  },
  {
    title: 'YARIS Agent',
    subtitle: 'Assistente corporativo com RAG',
    categories: ['IA & LLMs'],
    description: 'Conhecimento interno com contexto e fontes. Agente com LangGraph, busca por departamento e execução com Gemini ou modelos locais via Ollama.',
    metric: '22 documentos',
    metricLabel: 'na base de conhecimento',
    icon: Network,
    color: 'purple',
    stack: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'Gemini', 'Ollama', 'Streamlit', 'OCI'],
    problem: 'Centralizar processos operacionais, políticas e dúvidas de colaboradores em uma base consultável. O YARIS evoluiu do plano de negócios acadêmico da Yara Ltda., empresa de moda consciente concebida no curso Técnico em Administração, para o Desafio Final Alura Agent do programa ONE + Alura.',
    solution: 'Stateful RAG com LangGraph: interface Streamlit → recuperação no ChromaDB com filtro por departamento → geração de resposta com fontes. A base reúne 22 documentos Markdown: 7 processos operacionais, 9 políticas e 6 guias/FAQs. Integração com Gemini na nuvem ou Ollama em execução local, histórico na sessão e tratamento de perguntas sem correspondência na base. Inclui regras de comunicação corporativa, tratamento de limites de cota e diagnóstico de indisponibilidade dos modelos locais.',
    results: 'Suíte documentada de 24 testes unitários e de integração com pytest, cobrindo aliases do banco vetorial, construção e transições do grafo, nós, prompts, compliance e classificação por setor. Implantação documentada em OCI Compute com Ubuntu e gerenciamento via systemd. A disponibilidade atual do serviço não foi verificada; não são declaradas métricas de acurácia ou redução de tempo de atendimento.',
    repository: 'https://github.com/jhsribeiro/yaris-agent',
  },
  {
    title: 'Agente Financeiro RAG',
    subtitle: 'Governança & análise documental',
    categories: ['IA & LLMs'],
    description: 'Consultas ao relatório financeiro Petrobras 3T25 com busca semântica e decisões de fluxo para tratar perguntas ambíguas ou sem evidências na base.',
    metric: '3 caminhos',
    metricLabel: 'resposta, contexto ou dado ausente',
    icon: Database,
    color: 'blue',
    stack: ['Python', 'LangGraph', 'LangChain', 'FAISS', 'Gemini', 'PyMuPDF', 'Jupyter'],
    problem: 'Apoiar a consulta de informações financeiras em documentos oficiais, com foco em governança estratégica, auditoria técnica e suporte à decisão. A base utilizada é o relatório Desempenho Financeiro Petrobras 3T25. O projeto é alinhado ao contexto de supervisão de estatais, sem indicar adoção oficial pelo Ministério de Minas e Energia.',
    solution: 'Agente em Jupyter Notebook com extração de PDF por pypdf/PyMuPDF, indexação vetorial local com FAISS e embeddings gemini-embedding-001. O LangGraph orquestra o nó de análise e uma borda condicional: responder com o contexto recuperado, encaminhar perguntas vagas para pedir_contexto ou sinalizar ausência de evidências em info_nao_encontrada. O modelo de geração documentado é o Gemini 2.0 Flash.',
    results: 'Entrega documentada de notebook com indexação e chat interativo, relatório de referência, requirements.txt, README e modelo de variáveis de ambiente. O fluxo contempla esclarecimento de perguntas ambíguas e sinalização de informação ausente como medidas para reduzir respostas sem base factual. Não foram fornecidos benchmarks de precisão, testes automatizados ou evidências de implantação em produção.',
    repository: 'https://github.com/jhsribeiro/agente-financeiro-rag',
  },
  {
    title: 'Checa AI', subtitle: 'Verificação no WhatsApp', categories: ['IA & LLMs', 'Engenharia de Dados'],
    description: 'Tecnologia contra a desinformação. Checagem de notícias no WhatsApp com classificação e explicações contextualizadas.',
    metric: '3 bases', metricLabel: 'brasileiras harmonizadas', icon: MessageCircle, color: 'green',
    stack: ['FastAPI', 'PostgreSQL', 'BERTimbau', 'Redis'],
    problem: 'Aproximar a verificação de notícias das pessoas no WhatsApp, com explicações compreensíveis e tratamento responsável de dados.',
    solution: 'Arquitetura Hexagonal em FastAPI, integrada à Evolution API. Redis Streams com Outbox Pattern e PostgreSQL para o fluxo de mensagens. BERTimbau na classificação e Gemini na explicabilidade híbrida em JSON estrito.',
    results: 'Harmonização de 3 bases brasileiras sem data leakage e anonimização alinhada à LGPD. Ecossistema de classificação e explicabilidade integrado; não foi informada uma métrica de acurácia.',
  },
  {
    title: 'Spotify Popularity', subtitle: 'Prediction', categories: ['Machine Learning'],
    description: 'O que torna uma música popular? Análise exploratória e modelos preditivos com validação sem vazamento de dados.',
    metric: 'Sem leakage', metricLabel: 'na validação cruzada', icon: AudioLines, color: 'purple',
    stack: ['Python', 'Pandas', 'Scikit-learn'],
    problem: 'Investigar os fatores relacionados à popularidade musical e construir um processo confiável de modelagem preditiva.',
    solution: 'Análise exploratória com Pandas e modelagem com Scikit-learn. Encoding de categorias realizado dentro da validação cruzada para impedir que informações de validação contaminem o treinamento.',
    results: 'Fluxo de análise e predição com prevenção de data leakage. As métricas numéricas de desempenho não foram disponibilizadas.',
    repository: 'https://github.com/jhsribeiro/spotify-popularity-prediction',
  },
  {
    title: 'Drive Easy',
    subtitle: 'API de locação de veículos',
    categories: ['Back-end & APIs'],
    description: 'API RESTful para gestão de clientes, frota e locações. Modelagem relacional, controle de acesso por perfil e cálculo automático de valores.',
    metric: '3 entidades',
    metricLabel: 'usuários, carros e locações',
    icon: Code2,
    color: 'blue',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'JWT', 'bcrypt'],
    problem: 'Organizar as operações de uma locadora, conectando usuários, veículos e locações. Separar as permissões de clientes e funcionários e restringir a consulta do cliente aos seus próprios registros.',
    solution: 'API RESTful em Node.js e Express com arquitetura MVC: rotas → middlewares JWT/perfil → controllers → models Sequelize → PostgreSQL. Modelo relacional com usuários, carros e locações, versionado por 4 migrations e inicializado com 3 seeders. Autenticação JWT, hashing de senhas com bcrypt e cadastro de funcionários protegido por chave administrativa. O valor da locação é calculado pela diária e pelo período, com atualização automática da disponibilidade do veículo.',
    results: 'Entrega de uma API para cadastro e autenticação, gestão de usuários e frota, registro e manutenção de locações e consulta isolada por cliente autenticado. O repositório reúne documentação e evidências visuais de testes de endpoints; não são declarados testes automatizados, métricas de desempenho ou implantação em produção.',
    repository: 'https://github.com/jhsribeiro/sistema-aluguel-carros',
    collaboration: 'Projeto colaborativo de Ester Alves, Isabela Marques, Jhiovana Silva Ribeiro e Thalita Soares, com orientação de Tiago Segato e parceria do Instituto Federal de Brasília (IFB) e Instituto HardwareBR. O material descreve as entregas da equipe, sem discriminar a autoria individual de cada funcionalidade.',
  },
];
type Project = typeof projects[number];
const pillars = [
  { icon: Sparkles, name: 'IA Generativa & Agentes', skills: ['Google Gemini API', 'LangChain', 'LangGraph', 'RAG Híbrido', 'ChromaDB', 'Qdrant', 'Engenharia de Prompt', 'BLEU / ROUGE'] },
  { icon: Database, name: 'Dados, Bancos & BI', skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'PostgreSQL', 'SAP HANA', 'ETL & Data Cleaning', 'Modelagem de Dados', 'Power BI', 'Excel Avançado'] },
  { icon: Code2, name: 'Engenharia & Back-end', skills: ['FastAPI', 'Node.js & Express', 'Redis Streams', 'Docker', 'Pytest', 'Git & GitHub', 'Spec-Driven Development'] },
  { icon: ShieldCheck, name: 'Cloud & Governança', skills: ['Google Cloud (GCP)', 'Oracle Cloud (OCI)', 'Linux / Bash', 'LGPD & Anonimização', 'Langfuse'] },
];
type LearningItem = { name: string; org: string; detail: string; url?: string };
const certificates: LearningItem[] = [
  { name: 'InsurMinds — Agentes Inteligentes com Redes Generativas', org: 'I2A2', detail: '72h · 2026' },
  { name: 'Oracle Cloud Infrastructure — ONE AI FOR TECH', org: 'Alura', detail: '2026', url: 'https://cursos.alura.com.br/user/jhiosribeiro/degree-oci-one-ai-for-tech-1077988/certificate' },
  { name: 'Inteligência de Dados e RAG Avançado — ONE AI FOR TECH', org: 'Alura', detail: '2026', url: 'https://cursos.alura.com.br/user/jhiosribeiro/degree-inteligencia-de-dados-e-rag-avancado-one-1077978/certificate' },
  { name: 'Fundamentos do Mundo da Inteligência Artificial', org: 'Alura', detail: '2026', url: 'https://cursos.alura.com.br/user/jhiosribeiro/degree-comecando-mundo-inteligencia-artificial-888840/certificate' },
  { name: 'Engenharia de Prompt & Introdução ao ML com Python', org: 'USP / ESALQ', detail: '16h · 2026 · 100% frequência' },
  { name: 'Desenvolvimento Back-End JavaScript', org: 'Instituto Federal de Brasília', detail: '200h · 2025' },
  { name: 'EF SET English Certificate', org: 'EF SET', detail: 'C2 Domínio pleno · 74/100 · 2026', url: 'https://cert.efset.org/pt/8TqbHv' },
];
const ongoingCourses: LearningItem[] = [
  { name: 'Engenharia de Agentes de IA em Produção', org: 'I2A2', detail: 'Em andamento', url: 'https://i2a2.org.br/cursos/engenharia-de-agentes-em-producao' },
  { name: 'EmpreendaIOT', org: 'Instituto HardwareBR', detail: 'Em andamento', url: 'https://hardware.org.br/empreendaiot-inscricao/' },
];
const iconClass = 'h-5 w-5 shrink-0';
const external = { target: '_blank', rel: 'noopener noreferrer' };

function LearningCard({ item }: { item: LearningItem }) {
  const content = <><div className="rounded-lg border border-[var(--line)] p-2.5"><Award className={`${iconClass} text-[var(--accent)]`} /></div><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold leading-6 group-hover:text-[var(--accent)]">{item.name}</h3><p className="mt-1 text-xs leading-5 text-[var(--muted)]">{item.org} · {item.detail}</p></div>{item.url && <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)]" />}</>;
  const className = 'group flex min-h-32 items-start gap-4 border-b border-[var(--line)] py-6';
  return item.url ? <a href={item.url} {...external} className={className}>{content}</a> : <div className={className}>{content}</div>;
}

function DataOrbit() {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const topics = [
    { id: 'dados', label: 'DADOS', position: 'left-[6%] top-[20%]', icon: Database },
    { id: 'ia', label: 'IA GENERATIVA', position: 'right-[-1%] top-[45%]', icon: Sparkles },
    { id: 'engenharia', label: 'ENGENHARIA', position: 'left-[19%] bottom-[9%]', icon: Code2 },
  ];

  return <div className="data-orbit relative mx-auto aspect-square w-full max-w-[470px]" data-active={activeTopic ?? 'none'}>
    <svg viewBox="0 0 460 460" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="currentColor" opacity=".18" /></pattern>
        <radialGradient id="orb"><stop stopColor="#ffedce" /><stop offset=".55" stopColor="#fca171" /><stop offset="1" stopColor="#dc5528" /></radialGradient>
        <pattern id="orbGrid" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0H0V9" fill="none" stroke="#9d3f20" strokeWidth=".5" /></pattern>
        <clipPath id="orbClip"><circle cx="235" cy="222" r="77" /></clipPath>
      </defs>
      <rect width="460" height="460" fill="url(#dots)" />
      <g fill="none" stroke="currentColor" strokeOpacity=".17">
        <circle cx="235" cy="222" r="133" strokeDasharray="3 6" />
        <circle cx="235" cy="222" r="192" />
        <path d="M235 20V425M30 222H440" strokeDasharray="3 7" />
      </g>
      <g className="orbit-track orbit-dados">
        <ellipse cx="235" cy="222" rx="204" ry="85" transform="rotate(-35 235 222)" />
        <circle className="orbit-electron" cx="67" cy="337" r="5" />
      </g>
      <g className="orbit-track orbit-ia">
        <ellipse cx="235" cy="222" rx="194" ry="76" transform="rotate(39 235 222)" />
        <circle className="orbit-electron" cx="388" cy="99" r="5" />
      </g>
      <g className="orbit-track orbit-engenharia">
        <ellipse cx="235" cy="222" rx="181" ry="104" transform="rotate(78 235 222)" />
        <circle className="orbit-electron" cx="273" cy="399" r="5" />
      </g>
      <g className="orbit-core">
        <circle cx="235" cy="222" r="85" fill="#e8723c" opacity=".1" />
        <circle cx="235" cy="222" r="77" fill="url(#orb)" />
        <g clipPath="url(#orbClip)">
          <circle cx="235" cy="222" r="77" fill="url(#orbGrid)" />
          <g className="orbit-globe-grid" fill="none" stroke="#9d3f20" strokeWidth=".6" opacity=".5">
            <ellipse cx="235" cy="222" rx="37" ry="77" />
            <ellipse cx="235" cy="222" rx="61" ry="77" />
            <ellipse cx="235" cy="222" rx="77" ry="30" />
            <ellipse cx="235" cy="222" rx="77" ry="57" />
          </g>
        </g>
      </g>
    </svg>
    {topics.map(({ id, label, position, icon: Symbol }) => {
      return <button
        key={id}
        type="button"
        aria-pressed={activeTopic === id}
        onMouseEnter={() => setActiveTopic(id)}
        onMouseLeave={() => setActiveTopic(null)}
        onFocus={() => setActiveTopic(id)}
        onBlur={() => setActiveTopic(null)}
        className={`orbit-topic absolute ${position} flex min-h-11 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-3 text-[var(--ink)] shadow-sm`}
      >
        <Symbol className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        <span className="font-mono text-xs tracking-wider">{label}</span>
      </button>;
    })}
    <span className="absolute right-4 top-2 font-mono text-xs text-[var(--muted)]">IDEIAS → IMPACTO</span>
    <span className="sr-only" aria-live="polite">{activeTopic ? `Tópico em destaque: ${topics.find(topic => topic.id === activeTopic)?.label}` : 'Visualização animada de dados, inteligência artificial e engenharia'}</span>
  </div>;
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const Icon = project.icon;
  const palettes: Record<string, string> = { orange: 'bg-[#fae7dd] text-[#a54425]', green: 'bg-[#e5eee5] text-[#376546]', purple: 'bg-[#eae5f3] text-[#685287]', blue: 'bg-[#e3ebf2] text-[#3d6486]', pink: 'bg-[#f4e5ea] text-[#8b4f67]' };
  return <article className="group flex min-w-0 flex-col rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
    <div className="mb-6 flex items-start justify-between"><div className={`rounded-xl p-3 ${palettes[project.color]}`}><Icon className="h-6 w-6" aria-hidden="true" /></div><span className="font-mono text-xs text-[var(--muted)]">0{index + 1} / PROJETO</span></div>
    <div className="mb-3 flex flex-wrap gap-2">{project.categories.map(c => <span key={c} className="rounded border border-[var(--line)] px-2 py-1 font-mono text-xs text-[var(--muted)]">{c}</span>)}</div>
    <h3 className="text-2xl font-semibold tracking-tight">{project.title} <span className="text-[var(--muted)]">— {project.subtitle}</span></h3>
    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
    <div className="my-5 flex items-baseline gap-3 border-y border-[var(--line)] py-4"><strong className="text-xl tracking-tight">{project.metric}</strong><span className="text-xs text-[var(--muted)]">{project.metricLabel}</span></div>
    <div className="mb-5 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-[var(--muted)]">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
    <button onClick={onOpen} className="mt-auto flex min-h-11 items-center justify-between border-t border-[var(--line)] pt-3 text-sm font-semibold">Explorar case study <ArrowUpRight className={`${iconClass} text-[var(--accent)] transition group-hover:translate-x-1`} /></button>
  </article>;
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('Todos');
  const [active, setActive] = useState('Início');
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    document.documentElement.lang = 'pt-BR';
    document.title = 'Jhiovana Ribeiro — Dados & IA Generativa';
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let stored: string | null = null;
    try { stored = localStorage.getItem('jr-theme'); } catch {}
    setDark(stored ? stored === 'dark' : media.matches);
    const update = () => { try { if (!localStorage.getItem('jr-theme')) setDark(media.matches); } catch { setDark(media.matches); } };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (selected) { dialog.current?.showModal(); document.body.style.overflow = 'hidden'; }
    return () => { document.body.style.overflow = ''; };
  }, [selected]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) setActive(e.target.getAttribute('data-nav') || 'Início');
    }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('[data-nav]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  function toggleTheme() {
    setDark(!dark);
    try { localStorage.setItem('jr-theme', dark ? 'light' : 'dark'); } catch {}
  }
  function closeCase() { dialog.current?.close(); setSelected(null); trigger.current?.focus(); }
  const nav = [['Início', 'inicio'], ['Sobre', 'sobre'], ['Projetos', 'projetos'], ['Habilidades', 'habilidades'], ['Certificações', 'certificacoes']];
  const visible = projects.filter(p => filter === 'Todos' || p.categories.includes(filter));
  return <div data-theme={dark ? 'dark' : 'light'} className="min-h-screen overflow-x-hidden bg-[var(--bg)] font-sans text-[var(--ink)] transition-colors selection:bg-orange-200 selection:text-stone-900 [--accent:#bd4926] [--bg:#f8f7f3] [--ink:#272923] [--line:#dedfd7] [--muted:#63655e] [--surface:#fdfcf9] data-[theme=dark]:[--accent:#ff9b75] data-[theme=dark]:[--bg:#191c19] data-[theme=dark]:[--ink:#f2f1e9] data-[theme=dark]:[--line:#3c423b] data-[theme=dark]:[--muted:#bec3b8] data-[theme=dark]:[--surface:#222621]">
    <a href="#conteudo" className="fixed left-4 top-[-100px] z-50 rounded bg-[var(--ink)] p-4 text-[var(--bg)] focus:top-4">Pular para o conteúdo</a>
    <header className="fixed inset-x-0 top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-4 px-6 lg:px-10">
        <a href="#inicio" aria-label="Jhiovana Ribeiro — início" className="flex min-h-11 items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ink)] font-mono text-sm font-bold text-[var(--bg)]">jr<span className="text-orange-500">.</span></span><span className="text-sm font-semibold tracking-tight">jhiovana ribeiro<span className="text-[var(--accent)]">.</span></span></a>
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">{nav.map(([name, id]) => <a key={id} href={`#${id}`} aria-current={active === name ? 'location' : undefined} className={`flex min-h-11 items-center text-sm ${active === name ? 'font-semibold text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--accent)]'}`}>{name}</a>)}</nav>
        <div className="flex items-center gap-3"><button onClick={toggleTheme} aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'} aria-pressed={dark} className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[var(--line)]">{dark ? <Sun className={iconClass} /> : <Moon className={iconClass} />}</button><a href="#contato" className="hidden min-h-11 items-center gap-3 rounded-lg bg-[var(--ink)] px-4 text-sm text-[var(--bg)] md:flex">Vamos conversar <ArrowUpRight className="h-4 w-4" /></a><button onClick={() => setMenu(!menu)} aria-label="Abrir navegação" aria-expanded={menu} className="min-h-11 min-w-11 lg:hidden">{menu ? <X className={iconClass} /> : <Menu className={iconClass} />}</button></div>
      </div>
      {menu && <nav aria-label="Navegação móvel" className="grid border-t border-[var(--line)] px-6 pb-4 lg:hidden">{nav.map(([name, id]) => <a className="flex min-h-11 items-center text-sm" key={id} href={`#${id}`} onClick={() => setMenu(false)}>{name}</a>)}</nav>}
    </header>
    <main id="conteudo" className="mx-auto max-w-[1240px] px-6 pt-20 lg:px-10">
      <section id="inicio" data-nav="Início" className="scroll-mt-24 pb-8 pt-14 md:pt-20">
        <div className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-mono text-xs"><span className="h-1.5 w-1.5 rounded-full bg-[#55845e]" /> DISPONÍVEL PARA NOVAS CONEXÕES</span>
            <p className="mb-3 mt-8 text-base text-[var(--muted)]">Olá, eu sou a Jhiovana <span className="text-[var(--accent)]">✳</span></p>
            <h1 className="text-[clamp(2.7rem,4.6vw,4.3rem)] font-semibold leading-[1.1] tracking-[-0.055em]">Dados que conectam.<br />Inteligência que<br /><span className="font-serif font-normal italic text-[var(--accent)]">gera impacto.</span></h1>
            <h2 className="mt-6 text-sm font-medium tracking-wide">Dados, Banco de Dados <span className="mx-1 text-[var(--accent)]">&</span> IA Generativa</h2>
            <p className="mt-4 max-w-[475px] text-base leading-7 text-[var(--muted)]">Transformo dados desestruturados em pipelines auditáveis, sistemas de RAG avaliados e soluções práticas com agentes de IA.</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#projetos" className="flex min-h-12 items-center gap-7 rounded-lg bg-[var(--accent)] px-5 text-sm font-medium text-[var(--bg)] data-[none]:text-white">Explorar projetos <ArrowDown className="h-4 w-4" /></a><a href={links.github} {...external} className="flex min-h-12 items-center gap-3 rounded-lg border border-[var(--line)] px-5 text-sm"><Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-4 w-4" /></a></div>
            <div className="mt-7 flex items-center gap-5 text-xs text-[var(--muted)]"><span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Brasília, Brasil</span><span className="h-3 border-l border-[var(--line)]" /><a href={links.linkedin} {...external} className="flex min-h-11 items-center gap-1.5"><Linkedin className="h-3.5 w-3.5" /> Vamos nos conectar <ArrowUpRight className="h-3.5 w-3.5" /></a></div>
          </div>
          <div className="min-w-0 px-2 pb-6"><DataOrbit /><div className="mt-1 flex justify-center gap-2 font-mono text-xs text-[var(--muted)]"><span className="text-[var(--accent)]">&lt;/&gt;</span> Construindo com propósito. Validando com dados.</div></div>
        </div>
        <div className="mt-12 grid grid-cols-2 divide-x divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)] py-6 md:grid-cols-4">
          {[[`${projects.length.toString().padStart(2, '0')}`, 'projetos selecionados'], [projects[0].metric, 'Hit@5 · RAG RemedIA'], ['2.728', 'chunks documentais processados'], ['120', 'casos no golden set']].map(([value, label]) => <div key={label} className="px-5 py-2 md:px-7"><strong className="text-3xl font-medium tracking-tight">{value}<span className="ml-1 text-[var(--accent)]">↗</span></strong><p className="mt-1 text-xs text-[var(--muted)]">{label}</p></div>)}
        </div>
      </section>
      <section id="projetos" data-nav="Projetos" className="scroll-mt-24 py-14">
        <SectionTitle number="01" eyebrow="PROJETOS SELECIONADOS" title="Da hipótese à solução." description="Problemas reais. Decisões técnicas. Resultados que podem ser avaliados." />
        <div className="mb-7 mt-7 flex flex-wrap items-center justify-between gap-4"><div className="flex flex-wrap gap-2" aria-label="Filtrar projetos">{categories.map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`min-h-11 rounded-lg border px-4 text-sm transition ${filter === c ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]' : 'border-[var(--line)] hover:border-[var(--muted)]'}`}>{c}{c === 'Todos' && <span className="ml-2 text-xs">{projects.length}</span>}</button>)}</div><span aria-live="polite" className="font-mono text-xs text-[var(--muted)]">{visible.length.toString().padStart(2, '0')} PROJETOS</span></div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visible.map(p => <ProjectCard key={p.title} project={p} index={projects.indexOf(p)} onOpen={() => { trigger.current = document.activeElement as HTMLElement; setSelected(p); }} />)}</div>
        <a href={links.github} {...external} className="mx-auto mt-7 flex min-h-11 w-fit items-center gap-3 text-sm text-[var(--muted)]"><Github className={iconClass} /> Mais código, experimentos e aprendizados no GitHub <ArrowUpRight className="h-4 w-4" /></a>
      </section>
      <section id="sobre" data-nav="Sobre" className="grid scroll-mt-24 gap-10 border-t border-[var(--line)] py-16 md:grid-cols-2">
        <div><SectionTitle number="02" eyebrow="SOBRE MIM" title="Curiosidade como ponto de partida. Dados como direção." /><p className="mt-6 text-base leading-7 text-[var(--muted)]">Sou Jhiovana Silva Ribeiro, desenvolvedora com foco em Dados, Banco de Dados e Inteligência Artificial Generativa. Gosto de conectar a organização dos dados à construção de soluções que façam sentido para as pessoas.</p><p className="mt-4 text-base leading-7 text-[var(--muted)]">Meu trabalho une engenharia, avaliação e governança: da qualidade na ingestão à explicabilidade dos resultados. Acredito em IA com contexto, responsabilidade e evidências.</p></div>
        <div className="space-y-5">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6"><GraduationCap className={`${iconClass} mb-4 text-[var(--accent)]`} /><span className="font-mono text-xs text-[var(--muted)]">FORMAÇÃO ACADÊMICA</span><h3 className="mt-2 text-lg font-semibold">Banco de Dados e Armazenamento Big Data</h3><p className="mt-2 text-sm text-[var(--muted)]">Superior de Tecnologia · Centro Universitário IESB</p><div className="mb-2 mt-5 flex justify-between text-xs"><span>80% concluído</span><span>Abril de 2027</span></div><div role="progressbar" aria-label="Graduação concluída" aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} className="h-1.5 rounded-full bg-[var(--line)]"><div className="h-full w-4/5 rounded-full bg-[var(--accent)]" /></div></div>
          <div className="rounded-xl border border-[var(--line)] p-6"><Sparkles className={`${iconClass} mb-4 text-[var(--accent)]`} /><span className="font-mono text-xs text-[var(--muted)]">EXPERIÊNCIA PRÁTICA</span><h3 className="mt-2 text-lg font-semibold">Residência em Inteligência Artificial</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">Instituto Eldorado & Universidade de Brasília (UnB)<br />PBIA · Ministério da Ciência, Tecnologia e Inovação</p><div className="mb-2 mt-5 flex justify-between text-xs"><span>48% concluído</span><span>Abril de 2027</span></div><div role="progressbar" aria-label="Período da residência concluído" aria-valuenow={48} aria-valuemin={0} aria-valuemax={100} className="h-1.5 rounded-full bg-[var(--line)]"><div className="h-full w-[48%] rounded-full bg-[var(--accent)]" /></div></div>
        </div>
      </section>
      <section id="habilidades" data-nav="Habilidades" className="scroll-mt-24 border-t border-[var(--line)] py-16"><SectionTitle number="03" eyebrow="CAIXA DE FERRAMENTAS" title="Uma stack. Muitas possibilidades." description="Tecnologias que conectam dados confiáveis a aplicações inteligentes." /><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{pillars.map(p => <div key={p.name} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5"><p.icon className="mb-5 h-6 w-6 text-[var(--accent)]" /><h3 className="mb-5 text-base font-semibold">{p.name}</h3><div className="flex flex-wrap gap-2">{p.skills.map(s => <span key={s} className="rounded-md border border-[var(--line)] px-2.5 py-1.5 text-xs text-[var(--muted)]">{s}</span>)}</div></div>)}</div></section>
      <section id="certificacoes" data-nav="Certificações" className="scroll-mt-24 border-t border-[var(--line)] py-16">
        <div className="flex flex-wrap items-end justify-between gap-4"><SectionTitle number="04" eyebrow="APRENDIZADO CONTÍNUO" title="Conhecimento em movimento." /><a href={links.certificates} {...external} className="flex min-h-11 items-center gap-2 text-sm text-[var(--accent)]">Ver todos os certificados <ArrowUpRight className={iconClass} /></a></div>
        <div className="mt-8 grid gap-x-8 md:grid-cols-2">{certificates.map(item => <LearningCard key={item.name} item={item} />)}</div>
        <h3 className="mt-12 font-mono text-xs tracking-wider text-[var(--muted)]">CURSOS EM ANDAMENTO</h3>
        <div className="mt-2 grid gap-x-8 md:grid-cols-2">{ongoingCourses.map(item => <LearningCard key={item.name} item={item} />)}</div>
      </section>
      <section id="contato" className="mb-14 scroll-mt-24 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-center md:py-16"><span className="font-mono text-xs tracking-widest text-[var(--accent)]">VAMOS CONSTRUIR ALGO RELEVANTE?</span><h2 className="mx-auto mt-5 max-w-2xl text-4xl font-medium leading-tight tracking-tight md:text-5xl">A próxima conexão pode<br />gerar um grande <span className="font-serif italic text-[var(--accent)]">impacto.</span></h2><p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[var(--muted)]">Aberta a oportunidades, colaborações e boas conversas sobre dados e inteligência artificial.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><a href={links.linkedin} {...external} className="flex min-h-12 items-center gap-4 rounded-lg bg-[var(--ink)] px-6 text-sm text-[var(--bg)]"><Linkedin className={iconClass} /> Conversar no LinkedIn <ArrowUpRight className="h-4 w-4" /></a><a href={links.github} {...external} className="flex min-h-12 items-center gap-3 rounded-lg border border-[var(--line)] px-5 text-sm"><Github className={iconClass} /> GitHub</a></div></section>
    </main>
    <footer className="border-t border-[var(--line)]"><div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-[var(--muted)] lg:px-10"><p>© {new Date().getFullYear()} Jhiovana Ribeiro. Feito com propósito.</p><span className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[var(--accent)]" /> Dados. Código. Impacto.</span><a href="#inicio" className="flex min-h-11 items-center gap-2">Voltar ao topo <ArrowUpRight className="h-4 w-4" /></a></div></footer>
    <dialog ref={dialog} aria-modal="true" aria-labelledby="case-title" onCancel={e => { e.preventDefault(); closeCase(); }} onClick={e => { if (e.target === e.currentTarget) closeCase(); }} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-[var(--ink)] shadow-2xl backdrop:bg-black/60 md:p-10">
      {selected && <>
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-xs text-[var(--accent)]">CASE STUDY / {selected.categories.join(' + ')}</span>
          <button autoFocus onClick={closeCase} aria-label="Fechar case study" className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[var(--line)]">
            <X className={iconClass} aria-hidden="true" />
          </button>
        </div>
        <h2 id="case-title" className="mt-4 text-3xl font-semibold tracking-tight">{selected.title}</h2>
        <p className="mt-2 text-base text-[var(--muted)]">{selected.subtitle}</p>
        <div className="my-6 rounded-lg border border-[var(--line)] p-4">
          <strong className="text-2xl text-[var(--accent)]">{selected.metric}</strong>
          <p className="mt-1 text-sm text-[var(--muted)]">{selected.metricLabel}</p>
        </div>
        {[
          ['01', 'O problema', selected.problem],
          ['02', 'Solução & arquitetura', selected.solution],
          ['03', 'Resultados & avaliação', selected.results],
        ].map(([n, title, text]) => <section key={n} className="mt-6">
          <h3 className="text-lg font-semibold"><span className="mr-3 font-mono text-xs text-[var(--accent)]">{n}</span>{title}</h3>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{text}</p>
        </section>)}
        {selected.collaboration && <section className="mt-6 rounded-lg border border-[var(--line)] p-4">
          <h3 className="text-lg font-semibold">Colaboração & créditos</h3>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{selected.collaboration}</p>
        </section>}
        <h3 className="mb-3 mt-6 text-lg font-semibold">Stack técnica</h3>
        <div className="flex flex-wrap gap-2">
          {selected.stack.map(s => <span key={s} className="rounded border border-[var(--line)] px-3 py-2 text-sm">{s}</span>)}
        </div>
        <a href={selected.repository || links.github} {...external} className="mt-7 flex min-h-11 items-center gap-3 text-sm font-semibold text-[var(--accent)]">
          {selected.repository ? 'Ver repositório do projeto' : 'Explorar perfil no GitHub'}
          <ArrowRight className={iconClass} aria-hidden="true" />
        </a>
      </>}
    </dialog>
  </div>;
}

function SectionTitle({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: string; description?: string }) {
  return <div><div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[.12em]"><span className="text-[var(--accent)]">{number} /</span><span className="text-[var(--muted)]">{eyebrow}</span></div><h2 className="text-3xl font-semibold leading-tight tracking-[-.04em] md:text-[36px]">{title}</h2>{description && <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{description}</p>}</div>;
}
