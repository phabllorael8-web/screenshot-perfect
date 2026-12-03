import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { GraduationCap, ShieldCheck, CheckCircle2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { metadata } from "@/features/portal/model";

export const Route = createFileRoute("/matriculas")({
  head: () =>
    metadata(
      "Matrículas 2027",
      "Solicite informações sobre vagas e pré-inscrição no CETI Cristino Castelo Branco, em Teresina.",
    ),
  component: Matriculas,
});

function Matriculas() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const payload = {
      student_name: String(values.get("student_name") ?? "").trim(),
      guardian_name: String(values.get("guardian_name") ?? "").trim(),
      phone: String(values.get("phone") ?? "").trim(),
      email: String(values.get("email") ?? "").trim() || null,
      grade: String(values.get("grade") ?? ""),
      message: String(values.get("message") ?? "").trim(),
    };

    setSubmitting(true);
    const { error } = await supabase.from("enrollment_requests").insert(payload);
    setSubmitting(false);

    if (error) {
      toast.error("Não foi possível enviar agora. Tente novamente mais tarde.");
      return;
    }

    setSent(true);
    form.reset();
    toast.success("Solicitação enviada à escola!");
  }

  return (
    <main className="page-width pb-16">
      <section className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-border bg-card">
        <div className="bg-primary px-6 py-8 text-primary-foreground md:px-10 md:py-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap size={15} /> Ano letivo 2027
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">Matrículas 2027</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/90 md:text-base">
            Quer estudar no CETI Cristino Castelo Branco? Preencha o formulário para solicitar
            informações sobre vagas e receber o contato da equipe escolar.
          </p>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,1fr)_250px] md:p-10">
          <div>
            {sent ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                <CheckCircle2 className="mb-3 text-emerald-500" size={30} />
                <h2 className="text-xl font-bold">Solicitação recebida!</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Seus dados foram enviados. A solicitação é uma pré-inscrição e não garante vaga;
                  a confirmação e as orientações oficiais serão feitas pela secretaria da escola.
                </p>
                <Button className="mt-5" onClick={() => setSent(false)}>
                  Enviar outra solicitação
                </Button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <h2 className="text-xl font-bold">Solicitação de pré-inscrição</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Os campos com * são obrigatórios.
                  </p>
                </div>

                <div className="form-field">
                  <label htmlFor="student_name">Nome completo do aluno *</label>
                  <input id="student_name" name="student_name" required minLength={2} maxLength={160} autoComplete="name" />
                </div>

                <div className="form-field">
                  <label htmlFor="guardian_name">Nome do responsável *</label>
                  <input id="guardian_name" name="guardian_name" required minLength={2} maxLength={160} />
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="phone">Telefone/WhatsApp do responsável *</label>
                    <input id="phone" name="phone" type="tel" required minLength={8} maxLength={30} autoComplete="tel" placeholder="(86) 99999-9999" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">E-mail (opcional)</label>
                    <input id="email" name="email" type="email" maxLength={160} autoComplete="email" />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="grade">Ano/série pretendido(a) em 2027 *</label>
                  <select id="grade" name="grade" required defaultValue="">
                    <option value="" disabled>Selecione o ano/série</option>
                    <option>6º ano do Ensino Fundamental</option>
                    <option>7º ano do Ensino Fundamental</option>
                    <option>8º ano do Ensino Fundamental</option>
                    <option>9º ano do Ensino Fundamental</option>
                    <option>1ª série do Ensino Médio</option>
                    <option>2ª série do Ensino Médio</option>
                    <option>3ª série do Ensino Médio</option>
                    <option>Quero informações sobre as séries disponíveis</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="message">Dúvidas ou informações adicionais (opcional)</label>
                  <textarea id="message" name="message" rows={4} maxLength={1000} placeholder="Escreva aqui, se desejar." />
                </div>

                <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <input className="mt-1" type="checkbox" required />
                  <span>Sou responsável pelo aluno e autorizo o uso destes dados para que o CETI Cristino Castelo Branco entre em contato sobre a solicitação de matrícula. *</span>
                </label>

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? "Enviando..." : "Enviar solicitação"}
                </Button>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  O envio não efetiva a matrícula nem garante vaga. A secretaria informará os documentos,
                  prazos e procedimentos oficiais.
                </p>
              </form>
            )}
          </div>

          <aside className="h-fit rounded-xl border border-border bg-muted/40 p-5">
            <ShieldCheck className="mb-3 text-primary" size={25} />
            <h2 className="font-bold">Sobre sua solicitação</h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li>• Formulário exclusivo do CETI Cristino Castelo Branco.</li>
              <li>• A equipe escolar poderá entrar em contato pelo telefone informado.</li>
              <li>• A pré-inscrição não substitui o processo oficial de matrícula.</li>
              <li>• Não envie documentos pessoais ou informações sensíveis neste formulário.</li>
            </ul>
          </aside>
        </div>
      </section>

      <div className="mx-auto mt-6 max-w-4xl">
        <Button variant="ghost" asChild>
          <a href="/"><ArrowLeft size={16} /> Voltar ao início</a>
        </Button>
      </div>
    </main>
  );
}
