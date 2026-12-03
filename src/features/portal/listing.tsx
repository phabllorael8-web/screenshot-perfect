import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { portalQuery } from "./queries";
import { filterPosts, type Filters } from "./model";
import { NewsCard } from "./stories";
export function Listing({
  title,
  description,
  kind = "news",
  categoryName,
  initial = {},
}: {
  title: string;
  description: string;
  kind?: string;
  categoryName?: string;
  initial?: Filters;
}) {
  const { data } = useSuspenseQuery(portalQuery);
  const [filters, setFilters] = useState<Filters>({ ...initial, kind });
  const fixedCategory = categoryName
    ? data.categories.find((c) => c.name === categoryName)?.id
    : "";
  // The public presentation listing should show only the four verified CETI
  // Cristino Castelo Branco stories added for the presentation, not unrelated
  // database/example publications.
  const presentationPosts = data.posts.filter((post) =>
    post.id.startsWith("f1000000-0000-4000-8000-"),
  );
  // The events archive is a dedicated historical gallery. Select the
  // editorial event records explicitly so they cannot be hidden by the news
  // listing's default kind filter or unrelated sample publications.
  const sourcePosts =
    kind === "event"
      ? data.posts.filter(
          (post) =>
            post.id.startsWith("f1000000-0000-4000-8000-") &&
            post.kind === "event",
        )
      : presentationPosts;
  const posts = filterPosts(sourcePosts, {
    ...filters,
    kind: kind === "event" ? "" : filters.kind,
    // Historical events should not be hidden by a category left selected
    // in the listing controls; show every category for the school's archive.
    category: kind === "event" ? "" : fixedCategory || filters.category || "",
  });
  const [limit, setLimit] = useState(12);
  return (
    <main className="page-width listing">
      <div className="page-title">
        <span className="eyebrow">EDUCANEWS</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <form className="filter-bar" onSubmit={(e) => e.preventDefault()}>
        <input
          type="search"
          aria-label="Buscar publicações"
          placeholder="Pesquisar notícias..."
          value={filters.query ?? ""}
          onChange={(e) => setFilters({ ...filters, query: e.target.value })}
        />
        <select
          aria-label="Filtrar por escola"
          value={filters.school ?? ""}
          onChange={(e) => setFilters({ ...filters, school: e.target.value })}
        >
          <option value="">Todas as escolas</option>
          {data.schools.map((s) => (
            <option value={s.id} key={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        {!categoryName && (
          <select
            aria-label="Filtrar por categoria"
            value={filters.category ?? ""}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">Todas as categorias</option>
            {data.categories.map((c) => (
              <option value={c.id} key={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}
        <input
          type="date"
          aria-label="Filtrar por data de publicação"
          value={filters.date ?? ""}
          onChange={(e) => setFilters({ ...filters, date: e.target.value })}
        />
        <Button variant="ghost" onClick={() => setFilters({ kind })}>
          Limpar
        </Button>
      </form>
      <p className="text-xs text-muted-foreground mb-5">
        {posts.length} {posts.length === 1 ? "publicação encontrada" : "publicações encontradas"}
      </p>
      <div className="news-grid">
        {posts.slice(0, limit).map((p) => (
          <NewsCard key={p.id} post={p} data={data} />
        ))}
      </div>
      {!posts.length && (
        <div className="empty-state">Nenhuma publicação encontrada. Tente outros filtros.</div>
      )}
      {posts.length > limit && (
        <Button className="mt-6" onClick={() => setLimit(limit + 12)}>
          Carregar mais
        </Button>
      )}
      {posts.some((p) => p.is_example) && <p className="example-note">
        Publicações marcadas como exemplo não representam acontecimentos reais.
      </p>}
    </main>
  );
}
