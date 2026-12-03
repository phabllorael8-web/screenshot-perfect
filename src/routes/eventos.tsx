import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/features/portal/listing";
import { portalQuery } from "@/features/portal/queries";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/eventos")({
  head: () => metadata("Memórias de eventos", "Relembre atividades, projetos e momentos já vividos pelos estudantes do CETI Cristino Castelo Branco."),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: Page,
});
function Page() {
  return (
    <Listing
      title="Eventos"
      description="Uma galeria de momentos que já fizeram parte da nossa história: projetos, palestras, esporte, cultura e conquistas dos estudantes."
      kind="event"
    />
  );
}
