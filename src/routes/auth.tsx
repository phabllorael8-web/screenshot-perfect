import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { metadata } from "@/features/portal/model";
export const Route = createFileRoute("/auth")({
  head: () =>
    metadata("Acesso administrativo", "Entre na sua conta para administrar o Notícias da Escola."),
  component: Auth,
});
function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (mode === "forgot") {
        const result = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (result.error) throw result.error;
        setMessage("Confira seu email para redefinir a senha.");
      } else if (mode === "signup") {
        const result = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name },
            emailRedirectTo: `${window.location.origin}/auth`,
          },
        });
        if (result.error) throw result.error;
        setMessage(
          "Confira seu email e confirme sua conta antes de entrar. O acesso administrativo depende de autorização.",
        );
      } else {
        const result = await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        await navigate({ to: "/admin" });
      }
    } catch (err) {
      setError(err instanceof Error ? translate(err.message) : "Não foi possível entrar.");
    } finally {
      setBusy(false);
    }
  }
  async function social(provider: "google" | "lovable") {
    setError("");
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.error) setError("Não foi possível entrar. Tente novamente.");
    else if (!result.redirected) navigate({ to: "/admin" });
  }
  return (
    <main className="page-width">
      <div className="auth-panel">
        <ShieldCheck size={30} className="text-primary" />
        <h1>
          {mode === "signup"
            ? "Criar conta"
            : mode === "forgot"
              ? "Recuperar senha"
              : "Área administrativa"}
        </h1>
        <p>
          {mode === "forgot"
            ? "Receba um link seguro no seu email."
            : "Um espaço reservado à equipe do portal."}
        </p>
        <form onSubmit={submit}>
          {mode === "signup" && (
            <div className="form-field">
              <label htmlFor="name">Nome de exibição</label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          {mode !== "forgot" && (
            <div className="form-field">
              <label htmlFor="password">Senha</label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
              />
            </div>
          )}
          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="form-success">
              {message}
            </p>
          )}
          <Button type="submit" disabled={busy}>
            {busy
              ? "Aguarde..."
              : mode === "signup"
                ? "Criar conta"
                : mode === "forgot"
                  ? "Enviar link"
                  : "Entrar"}
          </Button>
        </form>
        {mode === "login" && (
          <Button
            variant="link"
            onClick={() => {
              setMode("forgot");
              setError("");
              setMessage("");
            }}
          >
            Esqueci minha senha
          </Button>
        )}
        {mode !== "forgot" && (
          <>
            <div className="auth-divider">ou continue com</div>
            <Button variant="outline" onClick={() => social("google")}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Continuar com Google
            </Button>
            <Button variant="outline" onClick={() => social("lovable")}>
              <LovableMark />
              Continuar com Lovable
            </Button>
          </>
        )}
        <Button
          variant="link"
          onClick={() => {
            setMode(mode === "login" ? "signup" : "login");
            setError("");
            setMessage("");
          }}
        >
          {mode === "login" ? "Criar uma conta" : "Voltar para entrar"}
        </Button>
      </div>
    </main>
  );
}
function translate(message: string) {
  if (message.includes("Invalid login")) return "Email ou senha incorretos.";
  if (message.includes("Email not confirmed")) return "Confirme seu email antes de entrar.";
  if (message.includes("already registered")) return "Este email já está cadastrado.";
  if (message.includes("rate limit")) return "Muitas tentativas. Aguarde alguns minutos.";
  return "Não foi possível concluir. Confira seus dados e tente novamente.";
}
