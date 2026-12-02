import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/reset-password")({
  head: () =>
    metadata("Redefinir senha", "Defina uma nova senha para sua conta no Notícias da Escola."),
  component: Reset,
});
function Reset() {
  const [valid, setValid] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const recovery = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    supabase.auth.getUser().then(({ data }) => setValid(recovery && Boolean(data.user)));
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("As senhas precisam ser iguais.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setError("O link expirou ou a senha não atende aos requisitos.");
    else setSuccess(true);
  }
  return (
    <main className="page-width">
      <div className="auth-panel">
        <h1>Redefinir senha</h1>
        {success ? (
          <>
            <p className="form-success">Sua senha foi atualizada.</p>
            <Button asChild>
              <Link to="/auth">Voltar para entrar</Link>
            </Button>
          </>
        ) : valid ? (
          <form onSubmit={submit}>
            <div className="form-field">
              <label htmlFor="new-password">Nova senha</label>
              <input
                id="new-password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="confirm-password">Confirme a senha</label>
              <input
                id="confirm-password"
                type="password"
                required
                minLength={8}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <Button disabled={busy}>{busy ? "Salvando..." : "Salvar nova senha"}</Button>
          </form>
        ) : (
          <>
            <p>Abra o link de recuperação recebido por email. Se ele expirou, solicite um novo.</p>
            <Button asChild variant="outline">
              <Link to="/auth">Recuperar acesso</Link>
            </Button>
          </>
        )}
      </div>
    </main>
  );
}
