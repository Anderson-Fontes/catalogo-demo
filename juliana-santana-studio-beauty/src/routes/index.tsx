import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Brush,
  Check,
  Clock,
  Eye,
  Flower2,
  Hand,
  Leaf,
  MapPin,
  MessageCircle,
  Plus,
  Quote,
  Sparkles,
  Star,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import fotoAsset from "@/assets/foto.jpg.asset.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { categorias, linkWhatsapp, servicos, type Categoria } from "@/lib/servicos";
import { cn } from "@/lib/utils";

const TITULO = "Juliana Sant’ana Studio Beauty | Salão de beleza em Jacareí";
const DESCRICAO =
  "Cílios, sobrancelhas, unhas, maquiagem e estética no Centro de Jacareí. Nota 5,0 no Google. Agende pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const icones: Record<Categoria, LucideIcon> = {
  Cílios: Eye,
  Sobrancelhas: Sparkles,
  Depilação: Flower2,
  Unhas: Hand,
  Maquiagem: Brush,
  Estética: Leaf,
};

const menu = [
  { href: "#servicos", texto: "Serviços" },
  { href: "#horarios", texto: "Horários" },
  { href: "#avaliacoes", texto: "Avaliações" },
  { href: "#duvidas", texto: "Dúvidas" },
  { href: "#contato", texto: "Como chegar" },
];

const passos = [
  { titulo: "Escolha", texto: "Marque os serviços que você quer fazer." },
  { titulo: "Envie", texto: "A mensagem vai pronta para o WhatsApp." },
  { titulo: "Combine", texto: "Acertamos juntas o melhor dia e horário." },
];

// índice = dia da semana (0 = domingo)
const horarios = [
  { dia: "Domingo", hora: "Fechado" },
  { dia: "Segunda", hora: "Fechado" },
  { dia: "Terça", hora: "Fechado" },
  { dia: "Quarta", hora: "Fechado" },
  { dia: "Quinta", hora: "15:00 – 19:00" },
  { dia: "Sexta", hora: "Consulte no WhatsApp" },
  { dia: "Sábado", hora: "09:00 – 15:00" },
];
const ordemSemana = [1, 2, 3, 4, 5, 6, 0];

const avaliacoes = [
  "Materiais de primeira qualidade e ambiente muito aconchegante e acolhedor!",
  "Super indico o trabalho dela, além de sair de lá super linda!",
  "Sem falar no cappuccino com Nutella!",
];

const duvidas = [
  {
    pergunta: "Como faço para agendar?",
    resposta:
      "Escolha os serviços e toque no botão de agendar. A mensagem já vai pronta para o WhatsApp.",
  },
  { pergunta: "Quanto custa cada serviço?", resposta: "Os valores são informados pelo WhatsApp." },
  {
    pergunta: "Onde fica o studio?",
    resposta: "Rua Corneteiro de Jesus, 127, no Centro de Jacareí.",
  },
];

const petalas = [
  { left: 4, dur: 11, delay: 0 },
  { left: 13, dur: 9, delay: 3 },
  { left: 22, dur: 13, delay: 6 },
  { left: 31, dur: 8, delay: 1 },
  { left: 40, dur: 12, delay: 4.5 },
  { left: 49, dur: 10, delay: 2 },
  { left: 58, dur: 14, delay: 5 },
  { left: 67, dur: 9, delay: 0.5 },
  { left: 76, dur: 11, delay: 3.5 },
  { left: 85, dur: 13, delay: 1.5 },
  { left: 93, dur: 10, delay: 5.5 },
];

const MAPA_LINK =
  "https://www.google.com/maps/search/?api=1&query=Rua+Corneteiro+de+Jesus+127+Jacare%C3%AD+SP";

function Revelar({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setVisivel(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} data-visible={visivel} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

function Marca({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 90"
      aria-hidden="true"
      className={cn("fill-none stroke-gold [stroke-linecap:round] [stroke-width:5]", className)}
    >
      <path d="M20 40 Q100 100 180 40" />
      <path d="M40 54 28 70M68 66 61 84M100 70V89M132 66 139 84M160 54 172 70" />
      <path d="M30 26 Q100 -8 170 22" />
    </svg>
  );
}

function Titulo({ sobre, children, texto }: { sobre: string; children: ReactNode; texto?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-primary">{sobre}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
        {children}
      </h2>
      <span className="mx-auto mt-5 block h-px w-16 bg-gold" />
      {texto ? <p className="mt-5 text-muted-foreground">{texto}</p> : null}
    </div>
  );
}

function Index() {
  const [categoria, setCategoria] = useState<Categoria | "Todos">("Todos");
  const [escolhidos, setEscolhidos] = useState<string[]>([]);
  const [hoje, setHoje] = useState<number | null>(null);

  useEffect(() => setHoje(new Date().getDay()), []);

  const alternar = (nome: string) =>
    setEscolhidos((atual) =>
      atual.includes(nome) ? atual.filter((n) => n !== nome) : [...atual, nome],
    );

  const visiveis = servicos.filter((s) => categoria === "Todos" || s.categoria === categoria);
  const temEscolha = escolhidos.length > 0;

  return (
    <div className={cn("min-h-screen overflow-x-clip", temEscolha ? "pb-28" : "pb-0")}>
      {/* Topo */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
            <Marca className="h-6 w-10 shrink-0" />
            <span className="truncate font-display text-xl font-semibold tracking-wide">
              Juliana Sant’ana
            </span>
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
            {menu.map((m) => (
              <a
                key={m.href}
                href={m.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {m.texto}
              </a>
            ))}
          </nav>
          <a
            href="#servicos"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
          >
            Agendar
            <ArrowRight className="size-4" />
          </a>
        </div>
      </header>

      <main>
        {/* Capa */}
        <section id="inicio" className="relative overflow-hidden bg-hero-gradient text-hero-foreground">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {petalas.map((p) => (
              <i
                key={p.left}
                className="petal"
                style={{
                  left: `${p.left}%`,
                  animationDuration: `${p.dur}s`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </div>
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
            <div className="text-center md:text-left">
              <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-gold/40 bg-hero-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft backdrop-blur-sm">
                <Star className="size-3.5 fill-gold text-gold" />
                5,0 no Google · 94 avaliações
              </p>
              <h1 className="animate-rise mt-6 font-display text-5xl font-semibold leading-[1.02] [animation-delay:120ms] sm:text-6xl lg:text-7xl">
                <span className="text-shimmer">Juliana Sant’ana</span>
                <span className="mt-1 block font-medium italic text-gold-soft">Studio Beauty</span>
              </h1>
              <p className="animate-rise mx-auto mt-6 max-w-md text-lg text-hero-foreground/80 [animation-delay:240ms] md:mx-0">
                Cílios, sobrancelhas, unhas, maquiagem e estética em um espaço aconchegante no
                Centro de Jacareí.
              </p>
              <div className="animate-rise mt-9 flex flex-col items-center gap-3 [animation-delay:360ms] sm:flex-row sm:justify-center md:justify-start">
                <a
                  href="#servicos"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-hero-foreground px-7 py-3.5 font-semibold text-primary shadow-glow transition-transform hover:scale-105 sm:w-auto"
                >
                  Escolher serviços
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href={linkWhatsapp()}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hero-foreground/40 px-7 py-3.5 font-semibold text-hero-foreground transition-colors hover:bg-hero-foreground/10 sm:w-auto"
                >
                  <MessageCircle className="size-4" />
                  Chamar no WhatsApp
                </a>
              </div>
              <ul className="animate-rise mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-hero-foreground/75 [animation-delay:480ms] md:justify-start">
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-gold" /> Centro de Jacareí
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="size-4 text-gold" /> Quinta a sábado
                </li>
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
              <div
                aria-hidden="true"
                className="arch absolute -inset-3 border border-gold/50 md:-inset-4"
              />
              <img
                src={fotoAsset.url}
                width={382}
                height={510}
                fetchPriority="high"
                alt="Juliana no studio, em frente à parede com flores rosa e o logo dourado"
                className="arch animate-float relative w-full border-4 border-gold object-cover shadow-glow"
              />
              <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-background px-5 py-2.5 text-sm font-semibold text-foreground shadow-soft">
                <span className="flex text-gold" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </span>
                Nota máxima
              </div>
            </div>
          </div>
        </section>

        {/* Passos */}
        <section aria-label="Como agendar" className="mx-auto max-w-6xl px-5 pt-20">
          <ol className="grid gap-4 sm:grid-cols-3">
            {passos.map((p, i) => (
              <li key={p.titulo}>
                <Revelar className="flex h-full items-start gap-4 rounded-3xl border border-border bg-card p-6">
                  <span className="font-display text-5xl font-semibold leading-none text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-primary">{p.titulo}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.texto}</p>
                  </div>
                </Revelar>
              </li>
            ))}
          </ol>
        </section>

        {/* Serviços */}
        <section id="servicos" className="mx-auto max-w-6xl px-5 py-20">
          <Titulo
            sobre="Catálogo"
            texto="Toque nos serviços que quiser e envie tudo em uma única mensagem."
          >
            Nossos serviços
          </Titulo>

          <div
            role="group"
            aria-label="Categorias"
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {(["Todos", ...categorias] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === categoria}
                onClick={() => setCategoria(c)}
                className={cn(
                  "rounded-full border px-5 py-2 text-sm font-semibold transition-all hover:scale-105",
                  c === categoria
                    ? "border-primary bg-primary text-primary-foreground shadow-soft"
                    : "border-border bg-card text-secondary-foreground hover:border-primary",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiveis.map((s, i) => {
              const Icone = icones[s.categoria];
              const marcado = escolhidos.includes(s.nome);
              return (
                <li
                  key={s.nome}
                  className="animate-rise"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <button
                    type="button"
                    aria-pressed={marcado}
                    onClick={() => alternar(s.nome)}
                    className={cn(
                      "group grid h-full w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border bg-card p-5 text-left transition-all hover:-translate-y-1 hover:shadow-soft",
                      marcado ? "border-primary ring-2 ring-primary/25" : "border-border",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors",
                        marcado
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-primary",
                      )}
                    >
                      <Icone className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        {s.categoria}
                      </span>
                      <span className="mt-0.5 block font-display text-xl font-semibold leading-snug">
                        {s.nome}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {s.preco || "Valor sob consulta"}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                        marcado
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-primary/40 text-primary group-hover:bg-secondary",
                      )}
                    >
                      {marcado ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
                      {marcado ? "Escolhido" : "Escolher"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Avaliações */}
        <section id="avaliacoes" className="bg-secondary/60 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo sobre="5,0 em 94 avaliações no Google">O que dizem as clientes</Titulo>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {avaliacoes.map((texto) => (
                <Revelar key={texto} className="h-full">
                  <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
                    <Quote className="size-8 text-gold" aria-hidden="true" />
                    <blockquote className="mt-4 flex-1 font-display text-2xl leading-snug">
                      {texto}
                    </blockquote>
                    <figcaption className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
                      Cliente no Google
                      <span className="flex text-gold" aria-label="5 de 5 estrelas" role="img">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star key={i} className="size-4 fill-current" />
                        ))}
                      </span>
                    </figcaption>
                  </figure>
                </Revelar>
              ))}
            </div>
          </div>
        </section>

        {/* Horários e mapa */}
        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-20 lg:grid-cols-2">
          <Revelar>
            <div id="horarios" className="h-full rounded-3xl border border-border bg-card p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-primary">Atendimento</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">Horários</h2>
              <ul className="mt-6 divide-y divide-border">
                {ordemSemana.map((d) => {
                  const h = horarios[d];
                  if (!h) return null;
                  const fechado = h.hora === "Fechado";
                  return (
                    <li
                      key={h.dia}
                      className={cn(
                        "flex items-center justify-between gap-4 py-3.5",
                        d === hoje && "-mx-3 rounded-xl bg-secondary px-3",
                      )}
                    >
                      <span className="flex items-center gap-2 font-medium">
                        {h.dia}
                        {d === hoje ? (
                          <span className="rounded-full bg-primary px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-primary-foreground">
                            Hoje
                          </span>
                        ) : null}
                      </span>
                      <span
                        className={cn(
                          "text-right text-sm",
                          fechado ? "text-muted-foreground" : "font-semibold text-primary",
                        )}
                      >
                        {h.hora}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Revelar>

          <Revelar>
            <div id="contato" className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-primary">Localização</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">Como chegar</h2>
              <p className="mt-4 flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-1 size-4 shrink-0 text-primary" />
                Rua Corneteiro de Jesus, 127, Centro, Jacareí, SP, 12308-530
              </p>
              <iframe
                title="Mapa do studio"
                loading="lazy"
                src="https://maps.google.com/maps?q=Rua+Corneteiro+de+Jesus+127+Jacare%C3%AD+SP&output=embed"
                className="mt-6 min-h-64 w-full flex-1 rounded-2xl border-0"
              />
              <a
                href={MAPA_LINK}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-flex items-center gap-2 self-start font-semibold text-primary hover:underline"
              >
                Abrir no Google Maps
                <ArrowRight className="size-4" />
              </a>
            </div>
          </Revelar>
        </section>

        {/* Dúvidas */}
        <section id="duvidas" className="mx-auto max-w-3xl px-5 pb-20">
          <Titulo sobre="Ajuda">Dúvidas comuns</Titulo>
          <Accordion type="single" collapsible className="mt-8">
            {duvidas.map((d) => (
              <AccordionItem key={d.pergunta} value={d.pergunta}>
                <AccordionTrigger className="text-left font-display text-xl font-semibold hover:no-underline">
                  {d.pergunta}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {d.resposta}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Chamada final */}
        <section className="px-5 pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-hero-gradient px-6 py-16 text-center text-hero-foreground">
            <Marca className="mx-auto h-12 w-24" />
            <h2 className="mt-6 font-display text-4xl font-semibold sm:text-5xl">
              Pronta para se sentir <span className="italic text-gold-soft">ainda mais linda?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-hero-foreground/80">
              Fale com a Juliana e combine o melhor horário para você.
            </p>
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-hero-foreground px-8 py-4 font-semibold text-primary shadow-glow transition-transform hover:scale-105"
            >
              <MessageCircle className="size-5" />
              Agendar pelo WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-sm text-muted-foreground sm:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold text-foreground">Juliana Sant’ana</p>
            <p className="mt-1 italic">Studio Beauty</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">Endereço</p>
            <p className="mt-2">
              Rua Corneteiro de Jesus, 127, Centro
              <br />
              Jacareí, SP, 12308-530
            </p>
            <a href={MAPA_LINK} target="_blank" rel="noopener" className="mt-2 inline-block text-primary hover:underline">
              Ver no mapa
            </a>
          </div>
          <div>
            <p className="font-semibold text-foreground">Contato</p>
            <p className="mt-2">(12) 98896-6498</p>
            <a
              href="https://wa.me/c/5512988966498"
              target="_blank"
              rel="noopener"
              className="mt-2 inline-block text-primary hover:underline"
            >
              Catálogo no WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Barra de agendamento / botão flutuante */}
      {temEscolha ? (
        <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4">
          <div className="animate-rise mx-auto flex max-w-2xl items-center gap-3 rounded-full border border-border bg-card/95 p-2 pl-5 shadow-soft backdrop-blur-md">
            <p className="min-w-0 flex-1 truncate text-sm" aria-live="polite">
              <strong className="text-primary">
                {escolhidos.length} {escolhidos.length === 1 ? "serviço" : "serviços"}
              </strong>
              <span className="hidden text-muted-foreground sm:inline"> · {escolhidos.join(", ")}</span>
            </p>
            <button
              type="button"
              onClick={() => setEscolhidos([])}
              aria-label="Limpar seleção"
              className="flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <X className="size-4" />
            </button>
            <a
              href={linkWhatsapp(escolhidos)}
              target="_blank"
              rel="noopener"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-whatsapp-foreground transition-transform hover:scale-105"
            >
              <MessageCircle className="size-4" />
              Agendar no WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <a
          href={linkWhatsapp()}
          target="_blank"
          rel="noopener"
          aria-label="Chamar no WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition-transform hover:scale-110"
        >
          <MessageCircle className="size-6" />
        </a>
      )}
    </div>
  );
}
