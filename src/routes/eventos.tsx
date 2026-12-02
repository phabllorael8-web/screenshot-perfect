import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/features/portal/listing";
import { portalQuery } from "@/features/portal/queries";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/eventos")({
  head: () => metadata("Eventos", "Encontros, atividades e momentos para colocar na agenda."),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: Page,
});
function Page() {
  return (
    <Listing
      title="Eventos"
      description="Encontros, atividades e momentos para colocar na agenda."
      kind="event"
    />
  );
}
