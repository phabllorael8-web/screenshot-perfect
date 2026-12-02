import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/features/portal/listing";
import { portalQuery } from "@/features/portal/queries";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/esportes")({
  head: () =>
    metadata("Esportes", "Talento, dedicação e espírito de equipe dentro e fora da quadra."),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: Page,
});
function Page() {
  return (
    <Listing
      title="Esportes"
      description="Talento, dedicação e espírito de equipe dentro e fora da quadra."
      kind="news"
      categoryName="Esportes"
    />
  );
}
