import { useState, useEffect } from "react";
import { useRouter, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, LogOut, Upload, Save, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { type PortalData, type Post, postSchema, day } from "./model";
import type { Database } from "@/integrations/supabase/types";
type EnrollmentRequest = Database["public"]["Tables"]["enrollment_requests"]["Row"];
type Tab = "news" | "event" | "notice" | "schools" | "categories" | "enrollments" | "profile";
const tabs: [Tab, string][] = [
  ["news", "Notícias"],
  ["event", "Eventos"],
  ["notice", "Avisos"],
  ["enrollments", "Matrículas 2027"],
  ["schools", "Escolas"],
  ["categories", "Categorias"],
  ["profile", "Meu perfil"],
];
function emptyPost(kind: string): Post {
  return {
    id: "",
    title: "",
    summary: "",
    body: "",
    school_id: null,
    category_id: null,
    kind,
    image_url: "",
    gallery: [],
    author: "Redação escolar",
    published_at: new Date().toISOString(),
    event_at: null,
    location: "",
    featured: false,
    views: 0,
    is_example: false,
  };
}
export function Admin({ data, allowed }: { data: PortalData; allowed: boolean }) {
  const router = useRouter();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>("news");
  const [editing, setEditing] = useState<Post | null>(null);
  const [simple, setSimple] = useState<{ id: string; name: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  async function refresh() {
    await queryClient.invalidateQueries({ queryKey: ["portal"] });
    await router.invalidate();
  }
  async function logout() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }
  async function savePost(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setError("");
    const result = postSchema.safeParse(editing);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Verifique os campos.");
      return;
    }
    if (editing.kind === "event" && !editing.event_at) {
      setError("Informe a data e o horário do evento.");
      return;
    }
    setSaving(true);
    const response = editing.id
      ? await supabase.from("posts").update(result.data).eq("id", editing.id)
      : await supabase.from("posts").insert(result.data);
    setSaving(false);
    if (response.error) {
      setError("Não foi possível salvar. Verifique sua autorização.");
      return;
    }
    setEditing(null);
    toast.success("Publicação salva!");
    await refresh();
  }
  async function saveSimple(e: React.FormEvent) {
    e.preventDefault();
    if (!simple || !(tab === "schools" || tab === "categories")) return;
    const name = simple.name.trim();
    if (name.length < 2 || name.length > (tab === "schools" ? 160 : 60)) {
      setError("Informe um nome válido.");
      return;
    }
    setSaving(true);
    const response = simple.id
      ? await supabase.from(tab).update({ name }).eq("id", simple.id)
      : await supabase.from(tab).insert({ name });
    setSaving(false);
    if (response.error) {
      setError("Não foi possível salvar. O nome pode já estar cadastrado.");
      return;
    }
    setSimple(null);
    toast.success("Cadastro salvo!");
    await refresh();
  }
  async function remove(id: string) {
    const table = tab === "schools" || tab === "categories" ? tab : "posts";
    setSaving(true);
    const { error } = await supabase.from(table).delete().eq("id", id);
    setSaving(false);
    if (error) toast.error("Não foi possível excluir.");
    else {
      toast.success("Conteúdo excluído.");
      setDeleting(null);
      await refresh();
    }
  }
  async function upload(files: FileList | null, gallery = false) {
    if (!files || !editing) return;
    setSaving(true);
    try {
      const values: string[] = [];
      for (const file of Array.from(files)) {
        if (
          !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
          file.size > 10 * 1024 * 1024
        )
          throw new Error("Use JPG, PNG ou WebP de até 10 MB.");
        const path = `posts/${crypto.randomUUID()}.${file.name.split(".").pop()}`;
        const { error } = await supabase.storage.from("school-photos").upload(path, file);
        if (error) throw new Error("Não foi possível enviar a foto.");
        values.push(`storage:${path}`);
      }
      setEditing({
        ...editing,
        ...(gallery
          ? { gallery: [...editing.gallery, ...values] }
          : { image_url: values[0] ?? "" }),
      });
      toast.success("Fotos enviadas. Salve a publicação para exibi-las.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao enviar foto.");
    } finally {
      setSaving(false);
    }
  }
  if (!allowed)
    return (
      <main className="page-width">
        <div className="auth-panel">
          <h1>Acesso não autorizado</h1>
          <p>
            Sua conta ainda não tem permissão para administrar o portal. Somente a equipe autorizada
            pode cadastrar conteúdos.
          </p>
          <Button variant="outline" onClick={logout}>
            <LogOut />
            Sair da conta
          </Button>
        </div>
      </main>
    );
  const rows =
    tab === "schools"
      ? data.schools
      : tab === "categories"
        ? data.categories
        : data.posts.filter((p) => p.kind === tab);
  return (
    <main className="page-width">
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">EQUIPE DO PORTAL</span>
          <h1 className="text-3xl font-bold mt-2">Administração</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={logout}>
            <LogOut />
            Sair
          </Button>
          {tab !== "profile" && tab !== "enrollments" && (
            <Button
              onClick={() => {
                setError("");
                if (tab === "schools" || tab === "categories") setSimple({ id: "", name: "" });
                else setEditing(emptyPost(tab));
              }}
            >
              <Plus />
              Novo cadastro
            </Button>
          )}
        </div>
      </div>
      <div className="admin-tabs">
        {tabs.map(([id, label]) => (
          <Button
            key={id}
            variant={tab === id ? "default" : "outline"}
            onClick={() => {
              setTab(id);
              setEditing(null);
              setSimple(null);
              setDeleting(null);
              setError("");
            }}
          >
            {label}
          </Button>
        ))}
      </div>
      {tab === "profile" ? (
        <Profile />
      ) : tab === "enrollments" ? (
        <EnrollmentRequests />
      ) : (
        <>
          {editing && (
            <form className="editor" onSubmit={savePost}>
              <h2 className="text-xl font-bold mb-5">
                {editing.id ? "Editar publicação" : "Nova publicação"}
              </h2>
              <div className="form-field">
                <label htmlFor="post-title">Título</label>
                <input
                  id="post-title"
                  required
                  minLength={5}
                  maxLength={200}
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                />
              </div>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="post-school">Escola</label>
                  <select
                    id="post-school"
                    value={editing.school_id ?? ""}
                    onChange={(e) => setEditing({ ...editing, school_id: e.target.value || null })}
                  >
                    <option value="">Todas as escolas</option>
                    {data.schools.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="post-category">Categoria</label>
                  <select
                    id="post-category"
                    value={editing.category_id ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, category_id: e.target.value || null })
                    }
                  >
                    <option value="">Selecione</option>
                    {data.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="post-summary">Resumo</label>
                <textarea
                  id="post-summary"
                  maxLength={500}
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="post-body">Texto completo</label>
                <textarea
                  id="post-body"
                  required
                  minLength={10}
                  value={editing.body}
                  onChange={(e) => setEditing({ ...editing, body: e.target.value })}
                />
              </div>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="post-author">Autor</label>
                  <input
                    id="post-author"
                    required
                    value={editing.author}
                    onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="post-date">Data e hora da publicação</label>
                  <input
                    id="post-date"
                    type="datetime-local"
                    required
                    value={localDate(editing.published_at)}
                    onChange={(e) => {
                      if (e.target.value)
                        setEditing({
                          ...editing,
                          published_at: new Date(e.target.value).toISOString(),
                        });
                    }}
                  />
                </div>
              </div>
              {editing.kind === "event" && (
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="event-date">Data e hora do evento</label>
                    <input
                      id="event-date"
                      type="datetime-local"
                      required
                      value={editing.event_at ? localDate(editing.event_at) : ""}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          event_at: e.target.value ? new Date(e.target.value).toISOString() : null,
                        })
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="event-location">Local</label>
                    <input
                      id="event-location"
                      required
                      value={editing.location}
                      onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                    />
                  </div>
                </div>
              )}
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="post-photo">
                    <Upload size={13} className="inline" /> Foto principal (até 10 MB)
                  </label>
                  <input
                    id="post-photo"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={saving}
                    onChange={(e) => upload(e.target.files)}
                  />
                  {editing.image_url && (
                    <span className="text-xs text-muted-foreground">
                      Foto principal selecionada
                    </span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="post-gallery">Galeria de fotos</label>
                  <input
                    id="post-gallery"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    disabled={saving}
                    onChange={(e) => upload(e.target.files, true)}
                  />
                  <span className="text-xs text-muted-foreground">
                    {editing.gallery.length} fotos{" "}
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      onClick={() => setEditing({ ...editing, gallery: [] })}
                    >
                      Limpar galeria
                    </Button>
                  </span>
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
                Destacar esta publicação
              </label>
              {error && (
                <p role="alert" className="form-error mt-3">
                  {error}
                </p>
              )}
              <div className="editor-actions">
                <Button disabled={saving} type="submit">
                  <Save />
                  {saving ? "Salvando..." : "Salvar publicação"}
                </Button>
                <Button variant="outline" type="button" onClick={() => setEditing(null)}>
                  <X />
                  Cancelar
                </Button>
              </div>
            </form>
          )}
          {simple && (
            <form className="editor" onSubmit={saveSimple}>
              <div className="form-field">
                <label htmlFor="simple-name">
                  Nome {tab === "schools" ? "da escola" : "da categoria"}
                </label>
                <input
                  id="simple-name"
                  required
                  minLength={2}
                  value={simple.name}
                  onChange={(e) => setSimple({ ...simple, name: e.target.value })}
                />
              </div>
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              <div className="editor-actions">
                <Button disabled={saving}>
                  <Save />
                  Salvar cadastro
                </Button>
                <Button type="button" variant="outline" onClick={() => setSimple(null)}>
                  Cancelar
                </Button>
              </div>
            </form>
          )}
          <table className="admin-table">
            <thead>
              <tr>
                <th>{tab === "schools" || tab === "categories" ? "Nome" : "Publicação"}</th>
                <th className="hide-mobile">Data</th>
                <th className="text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    {"title" in row ? row.title : row.name}
                    {"is_example" in row && row.is_example && (
                      <span className="block text-xs text-muted-foreground">Exemplo</span>
                    )}
                  </td>
                  <td className="hide-mobile">
                    {"published_at" in row ? day(row.published_at) : "—"}
                  </td>
                  <td>
                    <div className="admin-actions">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Editar"
                        aria-label={`Editar ${"title" in row ? row.title : row.name}`}
                        onClick={() => {
                          setError("");
                          if ("title" in row) setEditing(row);
                          else setSimple(row);
                        }}
                      >
                        <Pencil />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Excluir"
                        aria-label={`Excluir ${"title" in row ? row.title : row.name}`}
                        onClick={() => setDeleting(row.id)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                    {deleting === row.id && (
                      <div className="flex flex-wrap justify-end gap-2 mt-2">
                        <span className="text-xs">Excluir permanentemente?</span>
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={saving}
                          onClick={() => remove(row.id)}
                        >
                          Sim, excluir
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setDeleting(null)}>
                          Cancelar
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <p className="empty-state">Nenhum cadastro ainda.</p>}
        </>
      )}
    </main>
  );
}
function localDate(value: string) {
  const d = new Date(value);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}
function Profile() {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [id, setId] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      setId(data.user.id);
      const result = await supabase.from("profiles").select("*").eq("id", data.user.id).single();
      if (result.data) {
        setName(result.data.display_name);
        if (result.data.avatar_url.startsWith("storage:")) {
          const signed = await supabase.storage
            .from("school-photos")
            .createSignedUrl(result.data.avatar_url.slice(8), 3600);
          setAvatar(signed.data?.signedUrl ?? "");
        } else setAvatar(result.data.avatar_url);
      }
    });
  }, []);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!id) return;
    setBusy(true);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: name.trim() })
      .eq("id", id);
    setBusy(false);
    if (error) toast.error("Não foi possível atualizar o perfil.");
    else toast.success("Perfil atualizado!");
  }
  async function upload(file: File | undefined) {
    if (!file || !id) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      toast.error("Use uma imagem de até 10 MB.");
      return;
    }
    setBusy(true);
    const path = `avatars/${id}/${crypto.randomUUID()}.${file.name.split(".").pop()}`;
    const upload = await supabase.storage.from("school-photos").upload(path, file);
    if (upload.error) {
      setBusy(false);
      toast.error("Não foi possível enviar a foto.");
      return;
    }
    const update = await supabase
      .from("profiles")
      .update({ avatar_url: `storage:${path}` })
      .eq("id", id);
    const signed = await supabase.storage.from("school-photos").createSignedUrl(path, 3600);
    setBusy(false);
    if (update.error) toast.error("Não foi possível salvar a foto.");
    else {
      setAvatar(signed.data?.signedUrl ?? "");
      toast.success("Foto atualizada!");
    }
  }
  return (
    <form className="editor" onSubmit={save}>
      <h2 className="text-xl font-bold mb-5">Meu perfil</h2>
      {avatar && <img src={avatar} alt="Sua foto de perfil" className="profile-avatar" />}
      <div className="form-field">
        <label htmlFor="profile-name">Nome de exibição</label>
        <input
          id="profile-name"
          required
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="profile-photo">Foto de perfil</label>
        <input
          id="profile-photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => upload(e.target.files?.[0])}
          disabled={busy}
        />
      </div>
      <Button disabled={busy}>
        <Save />
        Salvar perfil
      </Button>
    </form>
  );
}

function EnrollmentRequests() {
  const [items, setItems] = useState<EnrollmentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    supabase
      .from("enrollment_requests")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setError("Não foi possível carregar as solicitações.");
        else setItems(data ?? []);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-xl font-bold">Solicitações de pré-inscrição · 2027</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Dados enviados pelos responsáveis no formulário público do CETI Cristino Castelo Branco.
        </p>
      </div>
      {loading ? (
        <p className="empty-state">Carregando solicitações...</p>
      ) : error ? (
        <p role="alert" className="form-error">{error}</p>
      ) : !items.length ? (
        <p className="empty-state">Nenhuma solicitação recebida ainda.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{item.student_name}</h3>
                  <p className="text-sm text-muted-foreground">{item.grade}</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  Recebida em {day(item.created_at)}
                </span>
              </div>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="text-muted-foreground">Responsável</dt><dd className="font-medium">{item.guardian_name}</dd></div>
                <div><dt className="text-muted-foreground">Telefone</dt><dd className="font-medium">{item.phone}</dd></div>
                {item.email && <div><dt className="text-muted-foreground">E-mail</dt><dd className="font-medium">{item.email}</dd></div>}
              </dl>
              {item.message && <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">{item.message}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" asChild>
                  <a href={`https://wa.me/${item.phone.replace(/\\D/g, "")}`} target="_blank" rel="noreferrer">
                    Contatar pelo WhatsApp
                  </a>
                </Button>
                {item.email && <Button size="sm" variant="outline" asChild><a href={`mailto:${item.email}`}>Enviar e-mail</a></Button>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
