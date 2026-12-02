import { createFileRoute } from "@tanstack/react-router";
import { getAdmin } from "@/features/portal/portal.functions";
import { Admin } from "@/features/portal/admin";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/_authenticated/admin")({
  head: () =>
    metadata(
      "Administração",
      "Gerencie escolas, notícias, categorias, eventos e avisos do portal.",
    ),
  loader: () => getAdmin(),
  component: Page,
});
function Page() {
  const data = Route.useLoaderData();
  return <Admin data={data} allowed={data.allowed} />;
}
