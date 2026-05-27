import { useState } from "react";
import useInView from "../../hooks/useInView";

function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setStatus("success");
    setForm({ name: "", email: "", service: "", message: "" });
    setTimeout(() => setStatus(null), 4000);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    padding: "12px 16px",
    color: "#fff",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
    transition: "border 0.2s",
    fontFamily: "inherit",
  };

  return (
    <section
      id="contato"
      style={{ background: "#101828", padding: "6rem 2rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          ref={ref}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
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
              Contato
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
              Pronto para começar?
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 16,
                maxWidth: 460,
                margin: "0 auto",
              }}
            >
              Conte sobre seu projeto e retornaremos em até 24 horas com uma
              proposta.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.6fr",
              gap: "3rem",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            <div>
              <h3
                style={{
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 18,
                  margin: "0 0 1.5rem",
                }}
              >
                Vamos conversar
              </h3>
              {[
                ["📧", "E-mail", "contato@devstudio.com.br"],
                ["💬", "WhatsApp", "+55 (85) 9 9999-9999"],
                ["📍", "Localização", "Fortaleza, CE — Brasil"],
              ].map(([icon, label, val]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    gap: 14,
                    marginBottom: "1.5rem",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      background: "rgba(59,130,246,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        fontSize: 12,
                        marginBottom: 2,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}
                    >
                      {val}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 18,
                padding: "2rem",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
                className="form-row"
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      color: "rgba(255,255,255,0.5)",
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 6,
                    }}
                  >
                    Nome *
                  </label>
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    style={inputStyle}
                    onFocus={(e) =>
                      (e.target.style.border = "1px solid #3B82F6")
                    }
                    onBlur={(e) =>
                      (e.target.style.border =
                        "1px solid rgba(255,255,255,0.1)")
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      color: "rgba(255,255,255,0.5)",
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 6,
                    }}
                  >
                    E-mail *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    style={inputStyle}
                    onFocus={(e) =>
                      (e.target.style.border = "1px solid #3B82F6")
                    }
                    onBlur={(e) =>
                      (e.target.style.border =
                        "1px solid rgba(255,255,255,0.1)")
                    }
                  />
                </div>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label
                  style={{
                    display: "block",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 12,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  Tipo de projeto
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    cursor: "pointer",
                    backgroundImage: "none",
                    color: form.service ? "#fff" : "rgba(255,255,255,0.35)",
                  }}
                >
                  <option value="" disabled>
                    Selecione um serviço...
                  </option>
                  <option value="saas" style={{ background: "#101828" }}>
                    SaaS
                  </option>
                  <option value="landing" style={{ background: "#101828" }}>
                    Landing Page
                  </option>
                  <option value="ecommerce" style={{ background: "#101828" }}>
                    E-commerce
                  </option>
                  <option value="dashboard" style={{ background: "#101828" }}>
                    Dashboard
                  </option>
                  <option value="sistema" style={{ background: "#101828" }}>
                    Sistema Web
                  </option>
                  <option value="outro" style={{ background: "#101828" }}>
                    Outro
                  </option>
                </select>
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  style={{
                    display: "block",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 12,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  Mensagem *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Descreva seu projeto, seus objetivos e qualquer detalhe relevante..."
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                  onFocus={(e) => (e.target.style.border = "1px solid #3B82F6")}
                  onBlur={(e) =>
                    (e.target.style.border = "1px solid rgba(255,255,255,0.1)")
                  }
                />
              </div>

              {status === "success" && (
                <div
                  style={{
                    background: "rgba(16,185,129,0.1)",
                    border: "1px solid rgba(16,185,129,0.3)",
                    borderRadius: 10,
                    padding: "12px 16px",
                    marginBottom: "1rem",
                    color: "#34D399",
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  ✅ Mensagem enviada! Retornaremos em breve.
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  background: loading ? "#1D4ED8" : "#3B82F6",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: loading ? "wait" : "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (!loading) e.target.style.background = "#2563EB";
                }}
                onMouseLeave={(e) => {
                  if (!loading) e.target.style.background = "#3B82F6";
                }}
              >
                {loading ? "Enviando..." : "Enviar mensagem →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;