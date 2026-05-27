function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: `radial-gradient(ellipse 80% 60% at 50% -10%, #1e3a5f 0%, #101828 60%)`,
        position: "relative",
        overflow: "hidden",
        padding: "6rem 2rem 4rem",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: `${220 + i * 80}px`,
              height: `${220 + i * 80}px`,
              border: "1px solid rgba(59,130,246,0.12)",
              borderRadius: "50%",
              top: `${20 + i * 8}%`,
              left: `${65 + i * 4}%`,
              transform: "translate(-50%,-50%)",
              animation: `pulse ${3 + i * 0.8}s ease-in-out infinite alternate`,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            top: "30%",
            right: "8%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 720 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(59,130,246,0.1)",
              border: "1px solid rgba(59,130,246,0.3)",
              borderRadius: 100,
              padding: "6px 16px",
              marginBottom: "2rem",
              animation: "fadeUp 0.6s ease both",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#3B82F6",
                display: "inline-block",
              }}
            />
            <span style={{ color: "#93C5FD", fontSize: 13, fontWeight: 500 }}>
              Desenvolvimento sob medida
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#fff",
              margin: "0 0 1.5rem",
              letterSpacing: "-0.03em",
              animation: "fadeUp 0.7s 0.1s ease both",
            }}
          >
            Transformamos ideias em{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3B82F6, #93C5FD)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              produtos digitais
            </span>{" "}
            de alto impacto.
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.75,
              margin: "0 0 2.5rem",
              maxWidth: 560,
              animation: "fadeUp 0.7s 0.2s ease both",
            }}
          >
            Desenvolvemos sistemas SaaS, landing pages, e-commerces e dashboards
            para empresas que querem crescer com tecnologia de ponta.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              animation: "fadeUp 0.7s 0.3s ease both",
            }}
          >
            <a
              href="#projetos"
              style={{
                background: "#3B82F6",
                color: "#fff",
                padding: "14px 32px",
                borderRadius: 10,
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 15,
                transition: "all 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#2563EB";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "#3B82F6";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Ver Projetos →
            </a>
            <a
              href="#contato"
              style={{
                background: "transparent",
                color: "#fff",
                padding: "14px 32px",
                borderRadius: 10,
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 15,
                border: "1px solid rgba(255,255,255,0.2)",
                transition: "all 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255,255,255,0.06)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Falar com a equipe
            </a>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "2.5rem",
            marginTop: "5rem",
            flexWrap: "wrap",
            animation: "fadeUp 0.7s 0.4s ease both",
          }}
        >
          {[
            ["50+", "Projetos entregues"],
            ["98%", "Clientes satisfeitos"],
            ["5+", "Anos de experiência"],
          ].map(([n, l]) => (
            <div key={n}>
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "#fff",
                  lineHeight: 1,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.45)",
                  marginTop: 4,
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default Hero;