import { useState, useRef, useEffect } from "react";

function FloatingIcon({ icon, style }) {
  return (
    <div style={{
      position: "absolute",
      opacity: 0.07,
      fontSize: "64px",
      animation: `float ${style.duration} ease-in-out infinite`,
      animationDelay: style.delay,
      ...style
    }}>
      {icon}
    </div>
  );
}

function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm Minerva McGonagall, Los Pollos Hermanos' assistant. How can I help you today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const userMessage = input.trim();
    setInput("");
    const updatedMessages = [
      ...messages,
      { role: "user", content: userMessage }
    ];
    setMessages(updatedMessages);
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3001/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: updatedMessages.slice(-6)
        })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Sorry, I'm having trouble connecting. Please try again."
      }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const floatingIcons = [
    { icon: "🍗", style: { top: "5%", left: "3%", duration: "6s", delay: "0s" } },
    { icon: "🍟", style: { top: "15%", right: "4%", duration: "7s", delay: "1s" } },
    { icon: "🍔", style: { top: "40%", left: "2%", duration: "8s", delay: "2s" } },
    { icon: "🥤", style: { top: "60%", right: "3%", duration: "6s", delay: "0.5s" } },
    { icon: "🍳", style: { bottom: "20%", left: "4%", duration: "7s", delay: "1.5s" } },
    { icon: "🧅", style: { bottom: "10%", right: "5%", duration: "9s", delay: "3s" } },
    { icon: "🌮", style: { top: "75%", left: "3%", duration: "8s", delay: "2.5s" } },
    { icon: "🍖", style: { top: "28%", right: "3%", duration: "6s", delay: "0.8s" } },
  ];

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes dots {
          0%, 20% { content: '.'; }
          40% { content: '..'; }
          60%, 100% { content: '...'; }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #1a1a1a; }
        ::-webkit-scrollbar-thumb { background: #444; border-radius: 4px; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <div style={{
        minHeight: "100vh",
        background: "#000000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        position: "relative",
        overflow: "hidden"
      }}>

        {/* Floating background icons */}
        {floatingIcons.map((item, i) => (
          <FloatingIcon key={i} icon={item.icon} style={item.style} />
        ))}

        {/* Decorative circles in background */}
        <div style={{
          position: "absolute", width: "300px", height: "300px",
          border: "1px solid #222", borderRadius: "50%",
          top: "-100px", left: "-100px"
        }} />
        <div style={{
          position: "absolute", width: "200px", height: "200px",
          border: "1px solid #222", borderRadius: "50%",
          bottom: "-60px", right: "-60px"
        }} />
        <div style={{
          position: "absolute", width: "150px", height: "150px",
          border: "1px solid #1a1a1a", borderRadius: "50%",
          top: "50%", left: "10%"
        }} />

        {/* Chat container */}
        <div style={{
          width: "100%",
          maxWidth: "580px",
          margin: "20px",
          background: "#0a0a0a",
          borderRadius: "20px",
          border: "1px solid #222",
          overflow: "hidden",
          position: "relative",
          zIndex: 1,
          boxShadow: "0 0 60px rgba(255,255,255,0.03)"
        }}>

          {/* Header */}
          <div style={{
            padding: "24px 24px 20px",
            borderBottom: "1px solid #1a1a1a",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            background: "#0a0a0a"
          }}>
            {/* Logo circle */}
            <div style={{
              width: "48px", height: "48px",
              borderRadius: "50%",
              border: "1px solid #333",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "22px",
              background: "#111",
              flexShrink: 0
            }}>
              🍗
            </div>
            <div>
              <h2 style={{
                color: "#ffffff",
                fontSize: "17px",
                fontWeight: "600",
                letterSpacing: "0.3px"
              }}>
                Los Pollos Hermanos
              </h2>
              <p style={{
                color: "#555",
                fontSize: "12px",
                marginTop: "2px",
                letterSpacing: "0.5px"
              }}>
                MINERVA McGONAGALL · AI ASSISTANT
              </p>
            </div>
            {/* Online indicator */}
            <div style={{
              marginLeft: "auto",
              display: "flex", alignItems: "center", gap: "6px"
            }}>
              <div style={{
                width: "7px", height: "7px",
                borderRadius: "50%", background: "#fff",
                boxShadow: "0 0 6px #fff"
              }} />
              <span style={{ color: "#555", fontSize: "11px" }}>Online</span>
            </div>
          </div>

          {/* Messages area */}
          <div style={{
            height: "420px",
            overflowY: "auto",
            padding: "20px",
            background: "#0a0a0a"
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                marginBottom: "16px",
                alignItems: "flex-end",
                gap: "8px"
              }}>
                {msg.role === "assistant" && (
                  <div style={{
                    width: "28px", height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #333",
                    background: "#111",
                    display: "flex", alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    flexShrink: 0
                  }}>
                    M
                  </div>
                )}
                <div style={{
                  background: msg.role === "user" ? "#ffffff" : "#111111",
                  color: msg.role === "user" ? "#000000" : "#cccccc",
                  padding: "12px 16px",
                  borderRadius: msg.role === "user"
                    ? "18px 18px 4px 18px"
                    : "18px 18px 18px 4px",
                  maxWidth: "72%",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  border: msg.role === "user" ? "none" : "1px solid #1e1e1e",
                  whiteSpace: "pre-wrap",
                  letterSpacing: "0.1px"
                }}>
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div style={{
                display: "flex", alignItems: "flex-end",
                gap: "8px", marginBottom: "16px"
              }}>
                <div style={{
                  width: "28px", height: "28px",
                  borderRadius: "50%",
                  border: "1px solid #333",
                  background: "#111",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "12px"
                }}>
                  M
                </div>
                <div style={{
                  background: "#111",
                  border: "1px solid #1e1e1e",
                  padding: "12px 18px",
                  borderRadius: "18px 18px 18px 4px",
                  display: "flex", gap: "4px", alignItems: "center"
                }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: "6px", height: "6px",
                      borderRadius: "50%", background: "#444",
                      animation: `float 1.2s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          <div style={{
            padding: "16px 20px",
            borderTop: "1px solid #1a1a1a",
            display: "flex",
            gap: "10px",
            background: "#0a0a0a",
            alignItems: "center"
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about our menu, hours, reservations..."
              disabled={loading}
              style={{
                flex: 1,
                padding: "12px 18px",
                borderRadius: "24px",
                border: "1px solid #222",
                fontSize: "14px",
                outline: "none",
                background: "#111",
                color: "#ffffff",
                caretColor: "#ffffff",
                letterSpacing: "0.2px"
              }}
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              style={{
                width: "44px", height: "44px",
                borderRadius: "50%",
                background: loading ? "#222" : "#ffffff",
                color: loading ? "#555" : "#000000",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "all 0.2s"
              }}
            >
              ↑
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default App;