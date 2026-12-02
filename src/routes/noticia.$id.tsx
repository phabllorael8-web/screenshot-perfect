import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Share2, Copy, Eye, Clock, MapPin } from "lucide-react";
import { toast } from "sonner";
import { portalQuery } from "@/features/portal/queries";
import { metadata, day, time, articleSource } from "@/features/portal/model";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/noticia/$id")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(portalQuery);
    const post = data.posts.find((p) => p.id === params.id);
    if (!post) throw notFound();
    return {
      post,
      school: data.schools.find((s) => s.id === post.school_id)?.name,
      category: data.categories.find((c) => c.id === post.category_id)?.name,
    };
  },
  head: ({ loaderData }) =>
    metadata(
      loaderData?.post.title ?? "Publicação não encontrada",
      loaderData?.post.summary ?? "Esta publicação não está disponível.",
    ),
  component: Article,
});
function Article() {
  const { post, school, category } = Route.useLoaderData();
  const source = articleSource(post.body);
  const [views, setViews] = useState(post.views);
  useEffect(() => {
    // Presentation-only articles have fixed IDs and are not database records.
    if (post.id.startsWith("f1000000-")) return;
    const key = `view:${post.id}`;
    if (sessionStorage.getItem(key)) return;
    supabase.rpc("record_view", { post_id: post.id }).then(({ error }) => {
      if (!error) {
        sessionStorage.setItem(key, "1");
        setViews((v) => v + 1);
      }
    });
  }, [post.id]);
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: post.title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copiado!");
      }
    } catch {
      toast.error("Não foi possível compartilhar.");
    }
  }
  return (
    <main className="page-width">
      <article className="article">
        <Button asChild variant="link" className="px-0">
          <Link to="/noticias" search={{}}>
            <ArrowLeft />
            Voltar para as notícias
          </Link>
        </Button>
        <div className="mt-5">
          <span className="category-label">{category ?? "Notícias"}</span>
        </div>
        <h1>{post.title}</h1>
        <p className="article-summary">{post.summary}</p>
        <div className="article-meta">
          <span>{school ?? "Comunidade escolar"}</span>
          <span>Por {post.author}</span>
          <span>
            {day(post.published_at)} às {time(post.published_at)}
          </span>
          { !post.id.startsWith("f1000000-") && <span className="flex items-center gap-1">
            <Eye size={13} />
            {views} visualizações
          </span> }
        </div>
        {post.image_url && <img src={post.image_url} alt={post.title} className="article-cover" />}
        {post.event_at && (
          <div className="filter-bar mt-6">
            <Clock size={16} />
            {day(post.event_at)} · {time(post.event_at)}
            <MapPin size={16} />
            {post.location}
          </div>
        )}
        <div className="article-body">
          {source.body.split(/\\n\\n|\\\\n\\\\n/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {source.url && (
          <p className="my-6 text-sm text-muted-foreground">
            Resumo da reportagem original · Fonte:{" "}
            <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              Ler reportagem original
            </a>
          </p>
        )}
        {post.gallery.length > 0 && (
          <div className="gallery">
            {post.gallery.map((url, i) => (
              <img key={url} src={url} alt={`Foto ${i + 1} de ${post.title}`} loading="lazy" />
            ))}
          </div>
        )}
        <div className="share-row">
          <span className="text-xs text-muted-foreground">Compartilhe esta história</span>
          <Button variant="outline" onClick={share}>
            <Share2 />
            Compartilhar
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Copiar link"
            title="Copiar link"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href);
                toast.success("Link copiado!");
              } catch {
                toast.error("Não foi possível copiar o link.");
              }
            }}
          >
            <Copy />
          </Button>
        </div>
      </article>
    </main>
  );
}
