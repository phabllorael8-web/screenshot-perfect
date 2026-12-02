import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  School,
  Clock,
  Newspaper,
  GraduationCap,
  Trophy,
  Palette,
  FlaskConical,
  CalendarDays,
  Megaphone,
  Users,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { portalQuery } from "@/features/portal/queries";
import { metadata, day } from "@/features/portal/model";
import { NewsCard, EventItem } from "@/features/portal/stories";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Início",
      "Notícias, projetos, eventos e conquistas das escolas. Acompanhe tudo o que acontece na nossa comunidade escolar.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: Index,
});
const icons: Record<string, typeof Newspaper> = {
  Notícias: Newspaper,
  Educação: GraduationCap,
  Esportes: Trophy,
  Cultura: Palette,
  Projetos: FlaskConical,
  Conquistas: Trophy,
  Eventos: CalendarDays,
  Avisos: Megaphone,
};
function Index() {
  const { data } = useSuspenseQuery(portalQuery);
  const [school, setSchool] = useState("");
  const [category, setCategory] = useState("");
  const posts = data.posts.filter((p) => !school || p.school_id === school);
  const news = posts.filter((p) => p.kind === "news");
  const lead = news.find((p) => p.featured) ?? news[0];
  const side = news.filter((p) => p.id !== lead?.id).slice(0, 2);
  const latest = news.filter((p) => (!category || p.category_id === category) && p.id !== lead?.id);
  const events = posts
    .filter((p) => p.kind === "event" && p.event_at && new Date(p.event_at) >= new Date())
    .sort((a, b) => (a.event_at ?? "").localeCompare(b.event_at ?? ""));
  const notices = posts.filter((p) => p.kind === "notice");
  return (
    <>
      <main className="page-width">
        <section className="intro">
          <div>
            <span className="eyebrow">NOSSA COMUNIDADE EM MOVIMENTO</span>
            <h1>O que acontece na escola, acontece aqui.</h1>
            <p>Notícias, descobertas e conquistas que fazem parte do nosso dia a dia.</p>
          </div>
          <div className="school-select">
            <School size={17} />
            <select
              aria-label="Selecionar escola"
              value={school}
              onChange={(e) => setSchool(e.target.value)}
            >
              <option value="">Todas as escolas</option>
              {data.schools.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </section>
        {lead ? (
          <section className="feature-grid" aria-label="Notícias em destaque">
            <article className="lead-story">
              <img
                src={lead.image_url}
                alt="Estudantes apresentam um projeto de robótica na feira de ciências"
                fetchPriority="high"
              />
              <div className="lead-content">
                <span className="category-label yellow">EM DESTAQUE</span>
                <h2>{lead.title}</h2>
                <p>{lead.summary}</p>
                <Button asChild className="hero-button">
                  <Link to="/noticia/$id" params={{ id: lead.id }}>
                    Leia mais
                    <ArrowUpRight />
                  </Link>
                </Button>
                <div className="lead-meta">
                  <span className="flex items-center gap-1">
                    <School size={12} />
                    {data.schools.find((s) => s.id === lead.school_id)?.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {day(lead.published_at)}
                  </span>
                </div>
              </div>
            </article>
            <div className="side-features">
              {side.map((p) => (
                <Link to="/noticia/$id" params={{ id: p.id }} key={p.id} className="side-story">
                  <img src={p.image_url} alt={p.title} />
                  <div className="side-story-body">
                    <span
                      className={`text-category ${data.categories.find((c) => c.id === p.category_id)?.name === "Esportes" ? "sport" : ""}`}
                    >
                      {data.categories.find((c) => c.id === p.category_id)?.name}
                    </span>
                    <h3>{p.title}</h3>
                    <time>{day(p.published_at)}</time>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          <div className="empty-state">Nenhuma notícia publicada para esta escola.</div>
        )}
        <div className="category-strip" aria-label="Categorias">
          <Button variant={category ? "outline" : "default"} onClick={() => setCategory("")}>
            <Globe />
            Tudo
          </Button>
          {["Educação", "Esportes", "Cultura", "Projetos", "Conquistas", "Eventos", "Avisos"].map(
            (name) => {
              const c = data.categories.find((item) => item.name === name);
              const Icon = icons[name] ?? Newspaper;
              return (
                <Button
                  key={name}
                  variant={category === c?.id ? "default" : "outline"}
                  onClick={() => setCategory(c?.id ?? "")}
                >
                  <Icon />
                  {name}
                </Button>
              );
            },
          )}
        </div>
        <div className="content-columns">
          <section>
            <div className="section-heading">
              <h2>Últimas notícias</h2>
              <Link to="/noticias" search={{ school, category }}>
                Ver todas
                <ArrowRight size={13} />
              </Link>
            </div>
            <div className="news-grid">
              {latest.slice(0, 3).map((p) => (
                <NewsCard key={p.id} post={p} data={data} />
              ))}
            </div>
            {latest.length === 0 && (
              <div className="empty-state">
                Nenhuma notícia nesta categoria.
                <Button variant="link" asChild>
                  <Link
                    to={
                      category === data.categories.find((c) => c.name === "Eventos")?.id
                        ? "/eventos"
                        : "/avisos"
                    }
                  >
                    Ver publicações
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            )}
            <p className="example-note">
              Edição demonstrativa · Escolas e publicações ilustrativas. Imagens geradas por IA.
            </p>
          </section>
          <aside className="sidebar">
            <section>
              <div className="section-heading">
                <h2>Próximos eventos</h2>
                <CalendarDays size={18} className="text-primary" />
              </div>
              <div className="events-list">
                {events.slice(0, 3).map((p) => (
                  <EventItem post={p} key={p.id} />
                ))}
              </div>
              {!events.length && <p className="text-muted-foreground">Nenhum evento programado.</p>}
              <Button asChild variant="outline" className="events-more">
                <Link to="/eventos">
                  Ver calendário completo
                  <ArrowRight />
                </Link>
              </Button>
            </section>
            <section className="notice-section">
              <div className="section-heading">
                <h2>Avisos importantes</h2>
                <Megaphone size={18} className="text-primary" />
              </div>
              <div className="notice-list">
                {notices.slice(0, 2).map((p) => (
                  <Link
                    to="/noticia/$id"
                    params={{ id: p.id }}
                    key={p.id}
                    className="notice-item block"
                  >
                    <h3>
                      {p.title}
                      <ArrowUpRight size={13} className="inline ml-1" />
                    </h3>
                    <p>{p.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>
      <section className="community-band">
        <div className="page-width community-inner">
          <div className="community-icon">
            <Users size={28} />
          </div>
          <div>
            <h2>Cada escola tem uma história. A sua também.</h2>
            <p>Acompanhe de perto as novidades da sua comunidade escolar.</p>
          </div>
          <Button asChild>
            <Link to="/noticias" search={{}}>
              Explore as escolas
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
