
import useInView from "../../hooks/useInView";
function About() {
  const [ref, inView] = useInView();
  return (
    <section id="sobre" style={{ background: "#0D1521", padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
          className="about-grid"
        >
          <div>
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
              Sobre nós
            </span>
            <h2
              style={{
                fontSize: "clamp(2rem, 3.5vw, 2.6rem)",
                fontWeight: 800,
                color: "#fff",
                margin: "0 0 1.2rem",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Construímos software que gera resultado real.
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: 15,
                lineHeight: 1.8,
                margin: "0 0 1rem",
              }}
            >
              Somos uma equipe apaixonada por tecnologia e design, especializada
              em criar soluções digitais que unem estética e performance.
            </p>
            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: 15,
                lineHeight: 1.8,
                margin: "0 0 2rem",
              }}
            >
              Trabalhamos em parceria com empresas de todos os tamanhos, do
              early-stage ao scale-up, entregando produtos que as pessoas adoram
              usar.
            </p>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[
                ["React / Next.js", "#3B82F6"],
                ["Node.js", "#10B981"],
                ["TypeScript", "#8B5CF6"],
                ["PostgreSQL", "#F59E0B"],
              ].map(([tech, color]) => (
                <div
                  key={tech}
                  style={{ display: "flex", alignItems: "center", gap: 6 }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: color,
                      display: "inline-block",
                    }}
                  />
                  <span
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            {[
              [
                "⚡",
                "Entrega rápida",
                "Sprints focados e comunicação clara do início ao fim.",
              ],
              [
                "🔒",
                "Código seguro",
                "Boas práticas, autenticação robusta e dados protegidos.",
              ],
              [
                "📱",
                "Responsivo",
                "Perfeito em qualquer tela, do mobile ao desktop.",
              ],
              [
                "🔄",
                "Suporte",
                "Acompanhamento pós-entrega e melhorias contínuas.",
              ],
            ].map(([icon, title, desc]) => (
              <div
                key={title}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                  padding: "1.4rem",
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
                <h4
                  style={{
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 700,
                    margin: "0 0 6px",
                  }}
                >
                  {title}
                </h4>
                <p
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: 12,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
