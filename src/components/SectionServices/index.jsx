import { useState } from "react";
import useInView from "../../hooks/useInView";
function Services() {
  const [ref, inView] = useInView();

  const SERVICES = [
    {
      icon: "⚡",
      title: "SaaS",
      desc: "Plataformas escaláveis com arquitetura robusta, autenticação, billing e multi-tenancy.",
    },
    {
      icon: "🚀",
      title: "Landing Pages",
      desc: "Páginas de alta conversão com design estratégico, SEO e performance.",
    },
    {
      icon: "🛒",
      title: "E-commerce",
      desc: "Lojas virtuais completas com gateway de pagamento, estoque e painel admin.",
    },
    {
      icon: "📊",
      title: "Dashboards",
      desc: "Painéis analíticos com visualizações em tempo real, KPIs e relatórios.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      desc: "Interfaces centradas no usuário com foco em usabilidade e experiência.",
    },
    {
      icon: "🔧",
      title: "Sistemas Web",
      desc: "Sistemas customizados para automação de processos e gestão empresarial.",
    },
  ];
  return (
    <section
      id="servicos"
      style={{ background: "#0D1521", padding: "6rem 2rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          ref={ref}
          style={{
            textAlign: "center",
            marginBottom: "4rem",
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
            O que fazemos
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
            Soluções completas para
            <br />
            seu negócio digital
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 16,
              maxWidth: 520,
              margin: "0 auto",
            }}
          >
            Da ideia ao produto final. Entregamos com qualidade, agilidade e
            foco em resultado.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} service={s} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, delay }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      style={{
        background: hovered
          ? "rgba(59,130,246,0.07)"
          : "rgba(255,255,255,0.03)",
        border: hovered
          ? "1px solid rgba(59,130,246,0.35)"
          : "1px solid rgba(255,255,255,0.07)",
        borderRadius: 16,
        padding: "2rem",
        transition: "all 0.35s ease",
        cursor: "default",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${delay}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 12,
          background: "rgba(59,130,246,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          marginBottom: "1.2rem",
        }}
      >
        {service.icon}
      </div>
      <h3
        style={{
          color: "#fff",
          fontSize: 18,
          fontWeight: 700,
          margin: "0 0 0.6rem",
          letterSpacing: "-0.01em",
        }}
      >
        {service.title}
      </h3>
      <p
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: 14,
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        {service.desc}
      </p>
    </div>
  );
}

export default Services;
