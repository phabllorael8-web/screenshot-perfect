import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
export type Post = Database["public"]["Tables"]["posts"]["Row"];
export type School = Database["public"]["Tables"]["schools"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type PortalData = { posts: Post[]; schools: School[]; categories: Category[] };
export const postSchema = z.object({
  title: z.string().trim().min(5).max(200),
  summary: z.string().max(500),
  body: z.string().min(10).max(50000),
  school_id: z.string().uuid().nullable(),
  category_id: z.string().uuid().nullable(),
  kind: z.enum(["news", "event", "notice"]),
  image_url: z.string(),
  gallery: z.array(z.string()).max(20),
  author: z.string().trim().min(2).max(120),
  published_at: z.string().datetime({ offset: true }),
  event_at: z.string().datetime({ offset: true }).nullable(),
  location: z.string().max(200),
  featured: z.boolean(),
});
export type Filters = {
  query?: string;
  school?: string;
  category?: string;
  date?: string;
  kind?: string;
};
export function filterPosts(posts: Post[], filters: Filters) {
  return posts.filter(
    (p) =>
      (!filters.kind || p.kind === filters.kind) &&
      (!filters.school || p.school_id === filters.school) &&
      (!filters.category || p.category_id === filters.category) &&
      (!filters.date || p.published_at.slice(0, 10) === filters.date) &&
      (!filters.query ||
        `${p.title} ${p.summary} ${p.body}`
          .toLocaleLowerCase("pt-BR")
          .includes(filters.query.toLocaleLowerCase("pt-BR"))),
  );
}
export function canAdmin(roles: string[]) {
  return roles.includes("admin");
}
export function articleSource(body: string) {
  const match = body.match(/(?:^|\n\n)Fonte: (https:\/\/[^\s]+)\s*$/);
  const candidate = match?.[1];
  if (!candidate) return { body, url: null };
  try {
    const url = new URL(candidate);
    if (url.protocol !== "https:" || url.username || url.password) return { body, url: null };
    return { body: body.slice(0, match?.index).trim(), url: url.href };
  } catch {
    return { body, url: null };
  }
}
export function metadata(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | CETI Cristino Castelo Branco` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | EducaNews` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export const day = (value: string) =>
  new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
export const time = (value: string) =>
  new Date(value).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  });
