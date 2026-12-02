import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/features/portal/listing";
import { portalQuery } from "@/features/portal/queries";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/projetos")({
  head: () => metadata("Projetos", "Ideias que saem da sala de aula e transformam o mundo."),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: Page,
});
function Page() {
  return (
    <Listing
      title="Projetos"
      description="Ideias que saem da sala de aula e transformam o mundo."
      kind="news"
      categoryName="Projetos"
    />
  );
}
