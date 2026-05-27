import logo from "../../assets/img/logo.png";
const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];
function Footer() {
  return (
    <footer
      style={{
        background: "#080F1A",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "3rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        <div>
          <img
            src={logo}
            alt="Logo"
            style={{
              width: "150px",
            }}
          />
        </div>

        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, margin: 0 }}>
          © {new Date().getFullYear()} Codex System. Todos os direitos
          reservados.
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                color: "rgba(255,255,255,0.35)",
                textDecoration: "none",
                fontSize: 13,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.target.style.color = "rgba(255,255,255,0.35)")
              }
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}


export default Footer;