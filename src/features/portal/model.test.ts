import { describe, it, expect } from "vitest";
import { filterPosts, canAdmin, postSchema, articleSource, type Post } from "./model";
const base: Post = {
  id: "1",
  title: "Feira de ciências",
  summary: "Robótica na escola",
  body: "Projeto desenvolvido pelos alunos.",
  school_id: "escola-a",
  category_id: "projetos",
  kind: "news",
  image_url: "",
  gallery: [],
  author: "Redação",
  published_at: "2026-12-02T10:00:00Z",
  event_at: null,
  location: "",
  featured: true,
  views: 0,
  is_example: false,
};
const posts = [
  base,
  {
    ...base,
    id: "2",
    school_id: "escola-b",
    category_id: "esportes",
    title: "Futebol escolar",
    summary: "Jogos entre as turmas",
    published_at: "2026-12-01T10:00:00Z",
  },
];
describe("Portal rules", () => {
  it("preserves the official school article source", () => {
    const url = "https://www.pi.gov.br/detran-pi-leva-educacao-sobre-o-transito-para-estudantes-do-ceti-cristino-castelo-branco/";
    expect(articleSource(`Relato verificado.\n\nFonte: ${url}`)).toEqual({ body: "Relato verificado.", url });
  });
  it("does not expose unsafe source links", () => {
    expect(articleSource("Relato.\n\nFonte: javascript:alert(1)").url).toBeNull();
    expect(articleSource("Relato.\n\nFonte: https://user:password@example.com/").url).toBeNull();
  });
  it("filters news by selected school", () =>
    expect(filterPosts(posts, { school: "escola-a" }).map((p) => p.id)).toEqual(["1"]));
  it("filters news by category", () =>
    expect(filterPosts(posts, { category: "esportes" }).map((p) => p.id)).toEqual(["2"]));
  it("filters news by publication date", () =>
    expect(filterPosts(posts, { date: "2026-12-02" }).map((p) => p.id)).toEqual(["1"]));
  it("searches news without case sensitivity", () =>
    expect(filterPosts(posts, { query: "ROBÓTICA" }).map((p) => p.id)).toEqual(["1"]));
  it("allows administrator role", () => expect(canAdmin(["admin"])).toBe(true));
  it("rejects ordinary accounts from administration", () => expect(canAdmin(["user"])).toBe(false));
  it("rejects malformed submitted content", () =>
    expect(
      postSchema.safeParse({ ...base, school_id: null, category_id: null, title: "" }).success,
    ).toBe(false));
});
