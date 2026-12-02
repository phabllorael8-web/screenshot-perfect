import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import science from "@/assets/science.asset.json";
import sports from "@/assets/sports.asset.json";
import library from "@/assets/library.asset.json";
import culture from "@/assets/culture.asset.json";
import { publishedPhotoPaths, PUBLIC_PHOTO_LINK_SECONDS } from './published-photos';
export const getPortal = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("O portal está temporariamente indisponível.");
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const [posts, schools, categories] = await Promise.all([
    client.from("posts").select("*").order("published_at", { ascending: false }).limit(1000),
    client.from("schools").select("*").order("name"),
    client.from("categories").select("*").order("name"),
  ]);
  if (posts.error || schools.error || categories.error)
    throw new Error("Não foi possível carregar as publicações.");
  const examples: Record<string, string> = {
    "30000000-0000-0000-0000-000000000001": science.url,
    "30000000-0000-0000-0000-000000000002": sports.url,
    "30000000-0000-0000-0000-000000000003": library.url,
    "30000000-0000-0000-0000-000000000004": culture.url,
  };
  const browserUrl = import.meta.env["VITE_SUPABASE_URL"];
  const allowedPhotoPaths = publishedPhotoPaths(posts.data ?? []);
  async function image(value: string) {
    if (!value.startsWith("storage:")) return value;
    const path = value.slice(8);
    if (!allowedPhotoPaths.has(path)) return '';
    // Privileged signing is restricted to editorial paths already authorized
    // by the public post read above, never a caller-provided storage path.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data, error } = await supabaseAdmin.storage
      .from("school-photos")
      .createSignedUrl(path, PUBLIC_PHOTO_LINK_SECONDS);
    if (error) return "";
    const signed = data.signedUrl;
    return browserUrl ? signed.replace(String(url), browserUrl) : signed;
  }
  const resolved = await Promise.all(
    (posts.data ?? []).map(async (p) => ({
      ...p,
      image_url: await image(p.image_url || examples[p.id] || ""),
      gallery: await Promise.all(p.gallery.map(image)),
    })),
  );
  return { posts: resolved, schools: schools.data ?? [], categories: categories.data ?? [] };
});
export const getAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error || !allowed) return { allowed: false, posts: [], schools: [], categories: [] };
    const [posts, schools, categories] = await Promise.all([
      context.supabase.from("posts").select("*").order("published_at", { ascending: false }),
      context.supabase.from("schools").select("*").order("name"),
      context.supabase.from("categories").select("*").order("name"),
    ]);
    if (posts.error || schools.error || categories.error)
      throw new Error("Não foi possível carregar a administração.");
    return {
      allowed: true,
      posts: posts.data ?? [],
      schools: schools.data ?? [],
      categories: categories.data ?? [],
    };
  });
