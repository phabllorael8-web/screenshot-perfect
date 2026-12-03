import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import science from "@/assets/science.asset.json";
import sports from "@/assets/sports.asset.json";
import library from "@/assets/library.asset.json";
import culture from "@/assets/culture.asset.json";
import { publishedPhotoPaths, PUBLIC_PHOTO_LINK_SECONDS } from './published-photos';

// Editorial display-only stories for the CETI presentation. They are merged into
// the public response and are never inserted into or updated in Supabase.
function presentationStories(schoolId: string | null, categories: Database["public"]["Tables"]["categories"]["Row"][]) {
  const category = (name: string) => categories.find((item) => item.name.toLocaleLowerCase("pt-BR") === name.toLocaleLowerCase("pt-BR"))?.id ?? null;
  const base = {
    school_id: schoolId,
    author: "Redação EducaNews · Fontes externas",
    image_url: "",
    gallery: [] as string[],
    event_at: null,
    location: "",
    views: 0,
    is_example: false,
    kind: "news" as const,
  };
  return [
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000001",
      image_url: "https://www.meionews.com/uploads/imagens/2026/11/12/estudante-atleta-kaue-santos-de-17-anos-convocado-para-representar-o-piaui-na-taca-das-favelas-brasil-2026--be3afe2adc57ddfd.jpg",
      title: "Estudante do CETI Cristino Castelo Branco representará o Piauí na Taça das Favelas Brasil",
      summary: "Kauê Santos, de 17 anos, foi convocado para a competição nacional em Curitiba após se destacar na etapa estadual. A Seduc-PI custeará as passagens do estudante-atleta.",
      body: "O estudante-atleta Kauê Santos, de 17 anos, do CETI Cristino Castelo Branco, foi convocado para representar o Piauí na Taça das Favelas Brasil 2026, em Curitiba. A convocação veio após seu destaque na etapa estadual. A participação do jovem também conta com apoio da escola, da família e da Secretaria de Estado da Educação, que custeará as passagens aéreas.\n\nFonte: https://piauihoje.com/noticias/esportes/estudante-de-teresina-representara-piaui-na-taca-das-favelas-470994.html",
      category_id: category("Esportes"),
      published_at: "2026-11-12T13:44:00-03:00",
      featured: true,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000002",
      image_url: "https://www.pi.gov.br/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-13.41.32.jpeg",
      title: "CETI Cristino Castelo Branco realiza sua primeira feira literária",
      summary: "Com o tema “Piauí é Pertencimento”, estudantes apresentaram trabalhos inspirados em obras de autores piauienses e participaram de rodas de conversa.",
      body: "O CETI Cristino Castelo Branco realizou, em 17 de novembro de 2026, sua primeira feira literária, com o tema “Piauí é Pertencimento”. A programação reuniu estudantes e professores em apresentações inspiradas em obras como Ataliba, o Vaqueiro e Palha de Arroz. A Academia Piauiense de Letras destinou à escola mais de 300 exemplares de literatura piauiense, com mais de 120 títulos.\n\nFonte: https://seduc.pi.gov.br/noticias/noticia/13739/primeira-feira-literaria-do-ceti-cristino-castelo-branco-destaca-obras-de-autores-piauienses",
      category_id: category("Cultura"),
      published_at: "2026-11-17T12:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000003",
      image_url: "https://www.pi.gov.br/wp-content/uploads/2026/05/01-2.jpg",
      title: "Estudantes da escola publicam livro de poemas sobre a fauna brasileira",
      summary: "A coletânea digital “A Fauna Descrita em Poemas” reúne mais de 34 poemas e ilustrações produzidos por alunos sobre espécies ameaçadas de extinção.",
      body: "Estudantes do CETI Cristino Castelo Branco produziram o e-book “A Fauna Descrita em Poemas”, com mais de 34 poemas sobre animais brasileiros ameaçados de extinção. A iniciativa nasceu em uma Oficina de Poemas ligada ao Clube de Leitura da Seduc e integrou escrita autoral, criatividade e conscientização ambiental.\n\nFonte: https://fb.pensarpiaui.com/noticias/estudantes-da-rede-estadual-publicam-livro-de-poesias-sobre-preservacao-da-fauna-brasileira-ameacada-de-extincao/75304",
      category_id: category("Educação"),
      published_at: "2026-05-25T14:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000016",
      kind: "notice" as const,
      title: "Informativo: CETI realiza primeira Feira Literária",
      summary: "A escola promoveu a feira “Piauí é Pertencimento”, com apresentações inspiradas em obras de autores piauienses e atividades do Clube de Leitura.",
      body: "Em 17 de novembro de 2026, o CETI Cristino Castelo Branco realizou sua primeira Feira Literária, com o tema “Piauí é Pertencimento”. A programação reuniu estudantes e professores em apresentações inspiradas em obras como Ataliba, o Vaqueiro e Palha de Arroz, além de rodas de conversa na biblioteca. Este registro informativo reúne uma atividade já realizada pela comunidade escolar.\\n\\nFonte: https://seduc.pi.gov.br/noticias/noticia/13739/primeira-feira-literaria-do-ceti-cristino-castelo-branco-destaca-obras-de-autores-piauienses",
      category_id: category("Avisos"),
      published_at: "2026-11-17T12:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000017",
      kind: "notice" as const,
      title: "Informativo: Seminário Literário da APL na escola",
      summary: "O CETI recebeu acadêmicos, professores e estudantes em encontro dedicado à literatura piauiense, com entrega de obras para a escola.",
      body: "Em 16 de setembro de 2026, a Academia Piauiense de Letras realizou uma edição dos Seminários Literários no CETI Cristino Castelo Branco. O encontro reuniu acadêmicos, professores e alunos em uma manhã dedicada à leitura e à literatura piauiense, com a entrega de mais de 20 obras literárias para a escola. Este registro informativo se refere a uma atividade já realizada.\\n\\nFonte: https://www.academiapiauiensedeletras.org.br/apl-leva-seminarios-literarios-ao-ceti-cristino-castelo-branco-e-amplia-acesso-de-estudantes-a-literatura-piauiense/",
      category_id: category("Avisos"),
      published_at: "2026-09-16T12:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000018",
      kind: "notice" as const,
      title: "Informativo: ação de cidadania do TRE-PI no CETI",
      summary: "Estudantes participaram de palestra sobre participação feminina na política, democracia e cidadania, com atividade educativa sobre a urna eletrônica.",
      body: "Em 15 de setembro de 2026, a Escola Judiciária Eleitoral do Piauí realizou uma ação de cidadania no CETI Cristino Castelo Branco. A atividade incluiu palestra sobre participação feminina na política, diálogo sobre democracia e uma experiência educativa com a urna eletrônica. Este registro informativo descreve uma ação já realizada na escola.\\n\\nFonte: https://www.tre-pi.jus.br/comunicacao/noticias/2026/Setembro/juiza-keylla-ranyere-discute-participacao-feminina-na-politica-em-acao-da-eje-pi",
      category_id: category("Avisos"),
      published_at: "2026-09-15T12:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000011",
      image_url: "https://www.consed.org.br/storage/news/6ccf43v9fn81p7winmkju9k96h8tfg.jpeg",
      title: "A.V.I. — Assistente Virtual para Idosos",
      summary: "A equipe The Studyvengers criou uma solução com leitor de tela inteligente e assistente por voz para apoiar idosos em tarefas cotidianas e identificar riscos.",
      body: "Em maio de 2025, estudantes do CETI Cristino Castelo Branco participaram do Hackathon Estudantil “IA para o Futuro Humano e Sustentável”, com o projeto A.V.I. — Assistente Virtual para Idosos. A equipe The Studyvengers desenvolveu um aplicativo com leitor de tela inteligente e assistente por voz, pensado para auxiliar pessoas idosas em tarefas do dia a dia e identificar riscos em tempo real. A reportagem destaca a orientação do professor Danilo durante a preparação da equipe.\n\nFonte: https://www.consed.org.br/index.php/noticia/estudantes-seduc-desenvolvem-projetos-de-acessibilidade-e-inclusao-voltados-para-idosos",
      category_id: category("Projetos"),
      published_at: "2025-05-26T12:00:00-03:00",
      featured: true,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000012",
      image_url: "https://www.pi.gov.br/wp-content/uploads/2026/05/01-2.jpg",
      title: "A Fauna Descrita em Poemas — e-book criado pelos estudantes",
      summary: "A Oficina de Poemas do Clube de Leitura resultou em um livro digital com mais de 34 poemas e ilustrações sobre animais brasileiros ameaçados de extinção.",
      body: "Em 2026, estudantes do CETI Cristino Castelo Branco produziram o e-book “A Fauna Descrita em Poemas”, a partir de uma Oficina de Poemas ligada ao Clube de Leitura da Seduc. A coletânea reúne mais de 34 poemas e ilustrações sobre espécies brasileiras ameaçadas de extinção. A publicação foi feita em português e francês, valorizando a escrita autoral, a criatividade e a consciência ambiental.\n\nFonte: https://pensarpiaui.com/noticias/estudantes-da-rede-estadual-publicam-livro-de-poesias-sobre-preservacao-da-fauna-brasileira-ameacada-de-extincao/75304",
      category_id: category("Projetos"),
      published_at: "2026-05-25T14:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000013",
      title: "Robótica Seduc + TRON e Laboratório de Inovação",
      summary: "A escola recebeu o Laboratório de Inovação e Tecnologia e iniciou a parceria de robótica educativa, aproximando os estudantes de programação, criação e experimentação.",
      body: "Em setembro de 2024, foi inaugurado o Laboratório de Inovação e Tecnologia do CETI Cristino Castelo Branco, junto à abertura do projeto Robótica Seduc + TRON. A iniciativa levou formação em robótica educativa para a rede estadual e preparou professores para desenvolver atividades práticas com os estudantes.\n\nFonte: https://tron-edu.com/robotica-seduc-tron-inauguracao-do-projeto-de-robotica-e-do-laboratorio-de-inovacao-e-tecnologia/",
      category_id: category("Projetos"),
      published_at: "2024-09-20T12:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000014",
      title: "Estudantes ajudam a construir telescópio com impressão 3D",
      summary: "Alunos do CETI participaram do desenho, da programação e da montagem de peças de um telescópio que foi apresentado no Seduckathon e chegou a Londres.",
      body: "Estudantes do CETI Cristino Castelo Branco participaram da construção de um telescópio com peças produzidas em impressão 3D, colaborando com desenho, programação e montagem na Sala de Inovação. O equipamento integrou uma experiência pedagógica de robótica e tecnologia e foi apresentado no Seduckathon 2025. Em junho de 2025, um dos telescópios desenvolvidos por estudantes da rede estadual, incluindo alunos do CETI Cristino Castelo Branco, foi entregue em Londres ao físico George F. Smoot, vencedor do Prêmio Nobel de Física.\n\nFonte: https://seduc.pi.gov.br/noticias/noticia/12854/inteligencia-artificial-revoluciona-escolas-publicas-no-piaui-e-amplia-oportunidades-para-estudantes",
      category_id: category("Projetos"),
      published_at: "2025-06-27T12:00:00-03:00",
      featured: true,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000015",
      title: "Turismo Escolar — vivência cultural na Aldeia Nazaré",
      summary: "Quarenta estudantes participaram de uma experiência de aprendizagem sobre as tradições dos povos Tabajara e Tapuio, com rodas de conversa e oficinas culturais.",
      body: "Em setembro de 2025, 40 estudantes do CETI Cristino Castelo Branco participaram do Projeto Turismo Escolar, em Lagoa de São Francisco. Na Aldeia Nazaré, território dos povos Tabajara e Tapuio, conheceram tradições culturais por meio de rodas de conversa, danças, pintura corporal e oficinas de artesanato.\n\nFonte: https://tecnologia.consed.org.br/noticia/turismo-escolar-leva-estudantes-seduc-a-conhecerem-de-perto-tradicoes-indigenas-e-riquezas-culturais-do-piaui",
      category_id: category("Projetos"),
      published_at: "2025-09-29T12:00:00-03:00",
      featured: false,
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000005",
      kind: "event" as const,
      title: "Inauguração da reforma e modernização do CETI",
      summary: "A escola celebrou a entrega dos espaços reformados, climatizados e ampliados, com quadra poliesportiva, laboratórios, biblioteca e sala de judô.",
      body: "Em 9 de agosto de 2024, foi inaugurada a reforma, ampliação, modernização e climatização do CETI Cristino Castelo Branco. A solenidade marcou a entrega de novos espaços, incluindo laboratórios, quadra poliesportiva, sala de judô e área de convivência.\n\nFonte: https://seduc.pi.gov.br/noticias/noticia/12004/governador-rafael-fonteles-e-secretario-washington-bandeira-entregam-reforma-amplia-ao-e-moderniza-ao-de-centro-estadual-de-tempo-integral-cristino-castelo-branco",
      category_id: category("Eventos"),
      published_at: "2024-08-09T11:03:00-03:00",
      event_at: "2024-08-09T09:00:00-03:00",
      location: "CETI Cristino Castelo Branco · Teresina",
      image_url: "https://www.gp1.com.br/media/image_bank/2024/8/alunos-do-centro-estadual-de-tempo-integral-cristino-castelo-542970.jpeg.1500x1000_q85_crop.webp",
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000006",
      kind: "event" as const,
      title: "Palestra de Educação no Trânsito com o Detran",
      summary: "Cerca de 200 estudantes participaram de uma atividade sobre segurança viária, prevenção de acidentes e uso correto dos equipamentos de proteção.",
      body: "Em 10 de abril de 2025, o Detran realizou uma palestra de Educação no Trânsito para cerca de 200 estudantes do CETI Cristino Castelo Branco, abordando segurança viária, equipamentos de proteção e prevenção de acidentes.\n\nFonte: https://www.pi.gov.br/detran-pi-leva-educacao-sobre-o-transito-para-estudantes-do-ceti-cristino-castelo-branco/",
      category_id: category("Educação"),
      published_at: "2025-04-10T12:50:00-03:00",
      event_at: "2025-04-10T10:00:00-03:00",
      location: "CETI Cristino Castelo Branco · Teresina",
      image_url: "https://www.pi.gov.br/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-10-at-12.38.26-1-scaled.jpeg",
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000007",
      kind: "event" as const,
      title: "Blitz da Olimpíada Nacional de Eficiência Energética",
      summary: "A escola recebeu a etapa da Blitz ONEE, com atividades educativas e participação dos estudantes em uma mobilização sobre consumo consciente de energia.",
      body: "Em 12 de setembro de 2025, o CETI Cristino Castelo Branco foi a primeira escola de Teresina a receber a Blitz da Olimpíada Nacional de Eficiência Energética. A programação reuniu alunos em atividades interativas sobre energia e sustentabilidade.\n\nFonte: https://www.pi.gov.br/aneel-e-seduc-pi-lancam-nesta-sexta-feira-12-blitz-onee-em-teresina-para-incentivar-uso-consciente-de-energia-entre-jovens/",
      category_id: category("Educação"),
      published_at: "2025-09-12T09:57:00-03:00",
      event_at: "2025-09-12T08:00:00-03:00",
      location: "CETI Cristino Castelo Branco · Teresina",
      image_url: "https://www.gp1.com.br/media/image_bank/2025/9/alunos-participando-da-olimpiada-nacional-de-eficiencia-ener-568746.jpeg.1500x1000_q85_crop.webp",
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000008",
      kind: "event" as const,
      title: "Turismo Escolar: visita à Aldeia Nazaré",
      summary: "Quarenta estudantes conheceram tradições indígenas dos povos Tabajara e Tapuio, em uma vivência com rodas de conversa, danças e oficinas culturais.",
      body: "Em 29 de setembro de 2025, 40 estudantes do CETI Cristino Castelo Branco participaram do Projeto Turismo Escolar em Lagoa de São Francisco. Na Aldeia Nazaré, território dos povos Tabajara e Tapuio, conheceram tradições culturais por meio de rodas de conversa, danças, pintura corporal e oficinas de artesanato.\n\nFonte: https://pensarpiaui.com/noticias/turismo-escolar-leva-estudantes-para-conhecerem-de-perto-tradicoes-indigenas-e-riquezas-culturais-do-piaui/49915",
      category_id: category("Cultura"),
      published_at: "2025-10-01T10:00:00-03:00",
      event_at: "2025-09-29T08:00:00-03:00",
      location: "Aldeia Nazaré · Lagoa de São Francisco, PI",
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000009",
      kind: "event" as const,
      title: "Seminários Literários da Academia Piauiense de Letras",
      summary: "Acadêmicos, professores e estudantes se reuniram para conversar sobre literatura piauiense; mais de 20 obras foram disponibilizadas para a escola.",
      body: "Em 16 de setembro de 2026, a Academia Piauiense de Letras realizou uma edição dos Seminários Literários no CETI Cristino Castelo Branco. O encontro reuniu acadêmicos, professores e alunos e disponibilizou mais de 20 obras literárias para a escola.\n\nFonte: https://www.academiapiauiensedeletras.org.br/apl-leva-seminarios-literarios-ao-ceti-cristino-castelo-branco-e-amplia-acesso-de-estudantes-a-literatura-piauiense/",
      category_id: category("Cultura"),
      published_at: "2026-09-16T12:00:00-03:00",
      event_at: "2026-09-16T09:00:00-03:00",
      location: "CETI Cristino Castelo Branco · Teresina",
    },
    {
      ...base,
      id: "f1000000-0000-4000-8000-000000000010",
      kind: "event" as const,
      title: "Primeira Feira Literária: Piauí é Pertencimento",
      summary: "Estudantes apresentaram trabalhos inspirados em autores piauienses, participaram de rodas de conversa e celebraram a literatura na biblioteca da escola.",
      body: "Em 17 de novembro de 2026, o CETI Cristino Castelo Branco realizou sua primeira feira literária, com o tema “Piauí é Pertencimento”. A programação reuniu apresentações inspiradas em obras piauienses, rodas de conversa e atividades do Clube de Leitura.\n\nFonte: https://seduc.pi.gov.br/noticias/noticia/13739/primeira-feira-literaria-do-ceti-cristino-castelo-branco-destaca-obras-de-autores-piauienses",
      category_id: category("Cultura"),
      published_at: "2026-11-17T12:00:00-03:00",
      event_at: "2026-11-17T09:00:00-03:00",
      location: "CETI Cristino Castelo Branco · Teresina",
      image_url: "https://www.pi.gov.br/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-13.41.32.jpeg",
    },
  ];
}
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
  const targetSchool = schools.data?.find((school) =>
    school.name.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("pt-BR").includes("cristino castelo branco"),
  );
  // Keep presentation stories visible even if the school has not yet been
  // registered (or has a different name) in the schools table.
  const displayStories = presentationStories(targetSchool?.id ?? null, categories.data ?? []);
  // This portal is dedicated to one unit only: never expose posts from other schools.
  const publicPosts = [
    ...resolved.filter((post) => targetSchool && post.school_id === targetSchool.id),
    ...displayStories,
  ].sort((a, b) => b.published_at.localeCompare(a.published_at));
  return {
    posts: publicPosts,
    schools: targetSchool ? [targetSchool] : [],
    categories: categories.data ?? [],
  };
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
    const targetSchool = (schools.data ?? []).find((school) =>
      school.name
        .normalize("NFD")
        .replace(/[\\u0300-\\u036f]/g, "")
        .toLocaleLowerCase("pt-BR")
        .includes("cristino castelo branco"),
    );
    return {
      allowed: true,
      posts: (posts.data ?? []).filter(
        (post) => targetSchool && post.school_id === targetSchool.id,
      ),
      schools: targetSchool ? [targetSchool] : [],
      categories: categories.data ?? [],
    };
  });
