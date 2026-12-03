import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Cpu,
  GraduationCap,
  Hammer,
  LibraryBig,
  School,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { metadata } from "@/features/portal/model";

export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Nossa história",
      "Conheça a trajetória, as melhorias e as conquistas do CETI Cristino Castelo Branco, em Teresina.",
    ),
  component: Index,
});

const milestones = [
  {
    year: "2012",
    label: "Memória escolar",
    title: "Uma escola presente na comunidade",
    description:
      "Um registro público de 2012 já cita a Unidade Escolar Cristino Castelo Branco em atividades de leitura, cordel e produção de um jornal feito por professores e estudantes. É o registro mais antigo localizado nesta pesquisa — não uma confirmação da data de fundação.",
    icon: BookOpen,
    source: "Registro sobre o projeto Redescobrindo o Cordel",
    href: "https://casadocantadorpiaui.blogspot.com/2012/06/",
  },
  {
    year: "2015",
    label: "Estrutura",
    title: "Reforma e ampliação da unidade",
    description:
      "A escola recebeu uma reforma estrutural e ampliação. O investimento de aproximadamente R$ 1,25 milhão viabilizou melhorias no prédio e espaços como cozinha, refeitório, laboratório de informática, biblioteca e auditório.",
    icon: Hammer,
    source: "Meio Norte · 10 de novembro de 2015",
    href: "https://websocket.meionorte.com/programas/agora/governador-wellington-dias-entrega-reforma-da-escola-cristino-castelo-branco-318554",
  },
  {
    year: "2023",
    label: "Nova etapa",
    title: "Adesão ao ensino em tempo integral",
    description:
      "A unidade passou a integrar a modalidade de tempo integral, ampliando o tempo de aprendizagem e as oportunidades de formação oferecidas aos estudantes.",
    icon: GraduationCap,
    source: "SEDUC-PI · histórico da unidade",
    href: "https://seduc.pi.gov.br/noticias/noticia/11991/governador-rafael-fonteles-e-secretario-washington-bandeira-inauguram-reforma-amplia-ao-e-moderniza-ao-de-escola-na-zona-norte-de-teresina-nesta-sexta-9",
  },
  {
    year: "2024",
    label: "Modernização",
    title: "Mais de R$ 3 milhões em melhorias",
    description:
      "A reforma, ampliação, modernização e climatização entregues em agosto trouxeram salas renovadas, biblioteca, laboratórios de informática e ciências, refeitório, quadra poliesportiva e vestiários.",
    icon: School,
    source: "SEDUC-PI · inauguração em 9 de agosto de 2024",
    href: "https://seduc.pi.gov.br/noticias/noticia/11991/governador-rafael-fonteles-e-secretario-washington-bandeira-inauguram-reforma-amplia-ao-e-moderniza-ao-de-escola-na-zona-norte-de-teresina-nesta-sexta-9",
  },
  {
    year: "2024",
    label: "Tecnologia",
    title: "Chegada do laboratório de inovação e robótica",
    description:
      "Em setembro foi inaugurado o Laboratório de Inovação e Tecnologia, junto ao projeto Robótica Seduc + TRON, aproximando os estudantes de experiências práticas com tecnologia e criação.",
    icon: Cpu,
    source: "TRON · 20 de setembro de 2024",
    href: "https://tron-edu.com/robotica-seduc-tron-inauguracao-do-projeto-de-robotica-e-do-laboratorio-de-inovacao-e-tecnologia/",
    image: "https://tron-edu.com/wp-content/uploads/2024/09/robotica-seduc-tron-inauguracao-do-projeto-de-robotica-e-do-laboratorio-de-inovacao-e-tecnologia-2-1024x683.webp",
    imageAlt: "Equipamento de impressão 3D no laboratório de inovação e tecnologia",
  },
  {
    year: "2025",
    label: "Formação",
    title: "Ensino integral, espaços especializados e cursos técnicos",
    description:
      "Em visita oficial, o Governo do Piauí informou que a escola atendia cerca de 400 estudantes e oferecia Ensino Fundamental e Médio integrado à educação profissional, com cursos técnicos em Desenvolvimento de Sistemas e Marketing Digital. A estrutura incluía laboratório de ciências, informática, sala de inovação, biblioteca, AEE, refeitório e quadra.",
    icon: LibraryBig,
    source: "Governo do Piauí · 12 de maio de 2025",
    href: "https://www.pi.gov.br/com-estrutura-moderna-centro-de-ensino-de-tempo-integral-cristino-castelo-branco-e-referencia-na-educacao-do-piaui/",
    image: "https://www.pi.gov.br/wp-content/uploads/2025/05/download-19-1.jpg",
    imageAlt: "Registro de visita e atividade escolar publicado pelo Governo do Piauí",
  },
  {
    year: "2026",
    label: "Cultura e autoria",
    title: "Literatura produzida e celebrada pelos estudantes",
    description:
      "A escola realizou sua primeira feira literária, com o tema “Piauí é Pertencimento”. Estudantes também participaram da produção do e-book “A Fauna Descrita em Poemas”, reunindo textos sobre a fauna brasileira e a preservação ambiental.",
    icon: BookOpen,
    source: "SEDUC-PI · primeira feira literária",
    href: "https://seduc.pi.gov.br/noticias/noticia/13739/primeira-feira-literaria-do-ceti-cristino-castelo-branco-destaca-obras-de-autores-piauienses",
  },
  {
    year: "2026",
    label: "Conquistas",
    title: "Talento estudantil que vai além dos muros da escola",
    description:
      "O estudante Kauê Santos foi convocado para representar o Piauí na Taça das Favelas Brasil, após se destacar na etapa estadual — uma conquista esportiva que também mobilizou a comunidade escolar.",
    icon: Trophy,
    source: "Piauí Hoje · reportagem sobre a convocação",
    href: "https://piauihoje.com/noticias/esportes/estudante-de-teresina-representara-piaui-na-taca-das-favelas-470994.html",
  },
];

function Index() {
  return (
    <main className="page-width pb-16">
      <section className="relative mb-12 overflow-hidden rounded-2xl border border-border bg-card">
        <img
          src="https://www.pi.gov.br/wp-content/uploads/2025/05/download-19-1.jpg"
          alt="Registro oficial de estudantes e equipe em atividade no CETI Cristino Castelo Branco"
          className="h-[260px] w-full object-cover object-center md:h-[390px]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
            <School size={14} /> Nossa trajetória
          </span>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white md:text-5xl">
            CETI Cristino Castelo Branco
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 md:text-lg">
            Da caminhada da comunidade às novas oportunidades: conheça os marcos,
            as transformações e as conquistas da nossa escola em Teresina.
          </p>
          <p className="mt-4 max-w-2xl text-base font-bold text-white md:text-xl">
            Venha construir o futuro dos seus filhos aqui!
          </p>
          <p className="mt-2 max-w-2xl text-sm font-semibold text-white/90 md:text-base">
            Orgulho de fazer parte da melhor escola do Piauí!
          </p>
          <Button asChild className="mt-5">
            <Link to="/matriculas">Quero informações sobre matrículas 2027 <ArrowRight size={16} /></Link>
          </Button>
        </div>
      </section>

      <section className="mb-10 grid gap-5 md:grid-cols-[1fr_300px]">
        <div>
          <span className="eyebrow">MEMÓRIA E TRANSFORMAÇÃO</span>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Uma história construída por muitas gerações</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            Reunimos registros públicos para mostrar como a unidade evoluiu:
            melhorias na estrutura, ampliação do tempo de aprendizagem, tecnologia,
            formação profissional, cultura e conquistas dos estudantes.
          </p>
        </div>
        <aside className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm font-semibold">Sobre a data de fundação</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            A data oficial de criação da escola ainda não apareceu nos registros
            públicos consultados. O marco de 2012 abaixo é o registro mais antigo
            localizado nesta pesquisa, não a data de fundação.
          </p>
        </aside>
      </section>

      <section aria-label="Linha do tempo da escola" className="relative">
        <div className="mb-7 flex items-center gap-3">
          <CalendarDays className="text-primary" size={22} />
          <h2 className="text-2xl font-bold">Linha do tempo</h2>
        </div>
        <div className="relative ml-3 border-l-2 border-primary/30 pl-7 md:ml-5 md:pl-10">
          {milestones.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={`${item.year}-${index}`} className="relative mb-8 grid gap-4 rounded-xl border border-border bg-card p-5 shadow-sm md:grid-cols-[110px_1fr] md:gap-6 md:p-7">
                <span className="absolute -left-[37px] top-7 h-4 w-4 rounded-full border-4 border-background bg-primary md:-left-[50px]" />
                <div>
                  <p className="text-3xl font-extrabold tabular-nums text-primary">{item.year}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</p>
                </div>
                <div className="min-w-0">
                  <div className="mb-2 flex items-center gap-2">
                    <Icon size={18} className="shrink-0 text-primary" />
                    <h3 className="text-lg font-bold">{item.title}</h3>
                  </div>
                  <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="mt-4 max-h-64 w-full rounded-lg border border-border object-cover md:max-w-xl"
                    />
                  )}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    {item.source} <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-card p-6 md:flex md:items-center md:justify-between md:p-8">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-primary/10 p-3 text-primary"><Users size={26} /></div>
          <div>
            <h2 className="text-xl font-bold">A história continua sendo escrita</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Cada turma, projeto, professor e estudante faz parte dos próximos capítulos do CETI.
            </p>
          </div>
        </div>
        <Button asChild className="mt-5 md:mt-0">
          <Link to="/noticias">
            Ver notícias e projetos <ArrowRight />
          </Link>
        </Button>
      </section>
    </main>
  );
}
