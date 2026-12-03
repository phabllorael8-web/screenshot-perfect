import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { portalQuery } from "@/features/portal/queries";
import { metadata } from "@/features/portal/model";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/sobre")({
  head: () =>
    metadata(
      "Sobre o portal",
      "Conheça o EducaNews, um espaço de encontro para alunos, professores e famílias.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  component: About,
});
function About() {
  const { data } = useSuspenseQuery(portalQuery);
  return (
    <main className="page-width">
      <div className="page-title">
        <span className="eyebrow">NOSSA COMUNIDADE</span>
        <h1>EducaNews</h1>
        <p>Um espaço para as histórias que merecem ser compartilhadas.</p>
      </div>
      <div className="about-body">
        <p>
          A escola é feita de pessoas, descobertas e encontros. O EducaNews aproxima
          estudantes, professores, funcionários e responsáveis de tudo o que acontece na comunidade
          escolar.
        </p>
        <p>
          Aqui, as conquistas dos alunos ganham espaço, os projetos inspiram novas ideias e as
          famílias acompanham os momentos importantes da vida escolar.
        </p>
        <div className="about-stats">
          <div>
            <strong>{data.schools.length}</strong>Escolas
          </div>
          <div>
            <strong>{data.posts.filter((p) => p.kind === "news").length}</strong>Notícias
          </div>
          <div>
            <strong>{data.categories.length}</strong>Categorias
          </div>
        </div>
        <p>
          Nosso portal acompanha o CETI Cristino Castelo Branco, em Teresina, Piauí. As notícias
          deste acervo são resumos de reportagens do Governo do Piauí, com as datas originais
          preservadas e links para consultar as fontes. O EducaNews é um portal da comunidade,
          sem vínculo oficial com o Governo do Estado.
        </p>
        <section className="mt-8 rounded-xl border border-border bg-card p-5">
          <h2 className="font-bold text-xl">Criação e desenvolvimento</h2>
          <p className="mt-3">
            <strong>Criador:</strong> Phabllo Rael Coutinho Teixeira.
          </p>
          <p className="mt-1">
            <strong>Colaboradores:</strong> Bárbara Gabrielle e Marcos Antônio.
          </p>
        </section>
        <h2 className="font-bold text-xl mt-6">Contato</h2>
        <p>Os canais de contato e redes sociais serão informados pela equipe do portal.</p>
        <Button asChild>
          <Link to="/noticias" search={{}}>
            Conheça as histórias
          </Link>
        </Button>
      </div>
    </main>
  );
}
