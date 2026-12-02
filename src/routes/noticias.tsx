import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/features/portal/listing";
import { portalQuery } from "@/features/portal/queries";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/noticias")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { q?: string; school?: string; category?: string } => ({
    ...(typeof s["q"] === "string" ? { q: s["q"] } : {}),
    ...(typeof s["school"] === "string" ? { school: s["school"] } : {}),
    ...(typeof s["category"] === "string" ? { category: s["category"] } : {}),
  }),
  head: () => metadata("Notícias", "As histórias e novidades de todas as escolas."),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: Page,
});
function Page() {
  const search = Route.useSearch();
  return (
    <Listing
      title="Notícias"
      description="As histórias e novidades de todas as escolas."
      kind="news"
      initial={{
        query: search.q ?? "",
        school: search.school ?? "",
        category: search.category ?? "",
      }}
    />
  );
}
