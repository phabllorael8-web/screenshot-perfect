import { Link, useRouter, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Search,
  ArrowUpRight,
  Menu,
  X,
  School,
  Instagram,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/educanews_logo.jpg.asset.json";
const nav = [
  ["Início", "/"],
  ["Notícias", "/noticias"],
  ["Eventos", "/eventos"],
  ["Esportes", "/esportes"],
  ["Projetos", "/projetos"],
  ["Avisos", "/avisos"],
  ["Matrículas 2027", "/matriculas"],
  ["Sobre", "/sobre"],
] as const;
export function ShellHeader() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [signed, setSigned] = useState(false);
  const navigate = useNavigate();
  const router = useRouter();
  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) setSigned(Boolean(data.user));
    });
    return () => {
      active = false;
    };
  }, [router.state.location.pathname]);
  return (
    <>
      <div className="topbar">
        <div className="page-width">
          <span>Portal oficial da comunidade do CETI Cristino Castelo Branco.</span>
          <span className="top-date">Quarta-feira, 2 de dezembro de 2026</span>
        </div>
      </div>
      <header className="main-header page-width">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <img src={logo.url} alt="" />
          </span>
          <span>
            EducaNews<span className="brand-dot">.</span>
          </span>
        </Link>
        <form
          className="header-search"
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/noticias", search: { q } });
          }}
        >
          <Search size={18} />
          <input
            aria-label="Pesquisar notícias"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="O que você quer descobrir hoje?"
          />
        </form>
        <Button variant="outline" asChild className="school-link">
          <Link to="/noticias" search={{}}>
            <School /> Encontre sua escola
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </header>
      <div className="nav-band">
        <nav
          className={`page-width navigation ${open ? "is-open" : ""}`}
          aria-label="Menu principal"
        >
          <div className="nav-items">
            {nav.map(([label, to]) => (
              <Button asChild variant="ghost" key={to}>
                <Link
                  to={to}
                  search={{}}
                  activeProps={{ className: "nav-active" }}
                  activeOptions={{ exact: to === "/" }}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </Button>
            ))}
          </div>
          <Button asChild variant="link" className="admin-link">
            <Link to={signed ? "/admin" : "/auth"}>
              <ShieldCheck />
              {signed ? "Minha conta" : "Área administrativa"}
              <ArrowUpRight size={14} />
            </Link>
          </Button>
        </nav>
      </div>
    </>
  );
}
export function ShellFooter() {
  return (
    <footer className="footer">
      <div className="page-width footer-content">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <img src={logo.url} alt="" />
          </span>
          <span>
            EducaNews<span className="brand-dot">.</span>
          </span>
        </Link>
        <p>
          As histórias que aproximam
          <br />
          nossa comunidade escolar.
        </p>
        <div>
          <span className="footer-label">FALE COM A SUA ESCOLA</span>
          <p>CETI Cristino Castelo Branco · Teresina-PI</p>
        </div>
        <div className="footer-social">
          <Mail size={20} />
          <Instagram size={20} />
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© 2026 CETI Cristino Castelo Branco</span>
        <span>Feito para a nossa comunidade.</span>
      </div>
    </footer>
  );
}
