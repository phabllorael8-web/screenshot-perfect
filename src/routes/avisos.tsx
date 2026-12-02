import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/features/portal/listing";
import { portalQuery } from "@/features/portal/queries";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/avisos")({
  head: () => metadata("Avisos", "Informações importantes para estudantes e famílias."),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: Page,
});
function Page() {
  return (
    <Listing
      title="Avisos"
      description="Informações importantes para estudantes e famílias."
      kind="notice"
    />
  );
}
