import { useState } from "react";
import useInView from "../../hooks/useInView";
const TAG_COLORS = {
  SaaS: "#3B82F6",
  "E-commerce": "#10B981",
  Dashboard: "#8B5CF6",
  "Landing Page": "#F59E0B",
  "Sistema Web": "#EF4444",
};
function Projects() {
  const PROJECTS = [
    {
      title: "Projeto Alpha",
      tag: "SaaS",
      desc: "Plataforma de gestão para equipes distribuídas com módulos de produtividade.",
      image: null,
      github: "https://github.com",
      link: "https://exemplo.com",
    },
    {
      title: "Store Pro",
      tag: "E-commerce",
      desc: "Loja virtual completa com checkout, estoque e painel administrativo.",
      image: null,
      github: "https://github.com",
      link: "https://exemplo.com",
    },
    {
      title: "Analytics Hub",
      tag: "Dashboard",
      desc: "Dashboard em tempo real para monitoramento de métricas de negócios.",
      image: null,
      github: null,
      link: "https://exemplo.com",
    },
    {
      title: "Nexus Landing",
      tag: "Landing Page",
      desc: "Landing page de alta conversão com A/B testing integrado.",
      image: null,
      github: "https://github.com",
      link: "https://exemplo.com",
    },
    {
      title: "CRM Connect",
      tag: "Sistema Web",
      desc: "Sistema de relacionamento com clientes totalmente customizado.",
      image: null,
      github: null,
      link: "https://exemplo.com",
    },
    {
      title: "FinTrack",
      tag: "SaaS",
      desc: "Controle financeiro empresarial com relatórios e integração bancária.",
      image: null,
      github: "https://github.com",
      link: "https://exemplo.com",
    },
  ];

  const [ref, inView] = useInView();
  const [filter, setFilter] = useState("Todos");
  const tags = ["Todos", ...new Set(PROJECTS.map((p) => p.tag))];
  const filtered =
    filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.tag === filter);

  return (
    <section
      id="projetos"
      style={{ background: "#101828", padding: "6rem 2rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          ref={ref}
          style={{
            textAlign: "center",
            marginBottom: "3rem",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease",
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "rgba(59,130,246,0.1)",
              color: "#60A5FA",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "5px 14px",
              borderRadius: 100,
              marginBottom: "1.2rem",
            }}
          >
            Portfólio
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              fontWeight: 800,
              color: "#fff",
              margin: "0 0 1rem",
              letterSpacing: "-0.02em",
            }}
          >
            Projetos que entregamos
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 16,
              maxWidth: 480,
              margin: "0 auto 2rem",
            }}
          >
            Cada projeto é único. Veja alguns dos trabalhos que desenvolvemos
            para nossos clientes.
          </p>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                style={{
                  background:
                    filter === t ? "#3B82F6" : "rgba(255,255,255,0.05)",
                  color: filter === t ? "#fff" : "rgba(255,255,255,0.55)",
                  border:
                    filter === t
                      ? "1px solid #3B82F6"
                      : "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 100,
                  padding: "6px 16px",
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filtered.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, delay }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      style={{
        background: hovered
          ? "rgba(255,255,255,0.05)"
          : "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        overflow: "hidden",
        transition: "all 0.35s ease",
        opacity: inView ? 1 : 0,
        transform: inView
          ? hovered
            ? "translateY(-4px)"
            : "translateY(0)"
          : "translateY(24px)",
        transitionDelay: `${delay}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          height: 200,
          background: "rgba(59,130,246,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "rgba(59,130,246,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                margin: "0 auto 8px",
              }}
            >
              🖼️
            </div>
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>
              Adicionar imagem
            </span>
          </div>
        )}
        <span
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            background: TAG_COLORS[project.tag] || "#3B82F6",
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 100,
            letterSpacing: "0.04em",
          }}
        >
          {project.tag}
        </span>
      </div>

      <div style={{ padding: "1.5rem" }}>
        <h3
          style={{
            color: "#fff",
            fontSize: 17,
            fontWeight: 700,
            margin: "0 0 0.5rem",
            letterSpacing: "-0.01em",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 14,
            lineHeight: 1.65,
            margin: "0 0 1.2rem",
          }}
        >
          {project.desc}
        </p>

        <div style={{ display: "flex", gap: "0.7rem" }}>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              style={{
                flex: 1,
                textAlign: "center",
                background: "#3B82F6",
                color: "#fff",
                padding: "9px 0",
                borderRadius: 8,
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 600,
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#2563EB")}
              onMouseLeave={(e) => (e.target.style.background = "#3B82F6")}
            >
              🔗 Ver Projeto
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              style={{
                flex: project.link ? "none" : 1,
                padding: project.link ? "9px 14px" : "9px 0",
                textAlign: "center",
                background: "rgba(255,255,255,0.06)",
                color: "rgba(255,255,255,0.7)",
                borderRadius: 8,
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 600,
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255,255,255,0.1)";
                e.target.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255,255,255,0.06)";
                e.target.style.color = "rgba(255,255,255,0.7)";
              }}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
export default Projects;
