import { useState } from "react";

const buttons = [
  ["C", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

const isOperator = (v) => ["÷", "×", "−", "+"].includes(v);

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [reset, setReset] = useState(false);
  const [flash, setFlash] = useState(false);

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 120);
  };

  const handleButton = (val) => {
    triggerFlash();

    if (val === "C") {
      setDisplay("0"); setPrev(null); setOp(null); setReset(false);
      return;
    }

    if (val === "±") {
      setDisplay((d) => d.startsWith("-") ? d.slice(1) : "-" + d);
      return;
    }

    if (val === "%") {
      setDisplay((d) => String(parseFloat(d) / 100));
      return;
    }

    if (isOperator(val)) {
      setPrev(parseFloat(display));
      setOp(val);
      setReset(true);
      return;
    }

    if (val === "=") {
      if (op && prev !== null) {
        const cur = parseFloat(display);
        let result;
        if (op === "÷") result = prev / cur;
        else if (op === "×") result = prev * cur;
        else if (op === "−") result = prev - cur;
        else result = prev + cur;
        const str = parseFloat(result.toFixed(10)).toString();
        setDisplay(str);
        setPrev(null); setOp(null); setReset(false);
      }
      return;
    }

    if (val === ".") {
      const base = reset ? "0" : display;
      if (!base.includes(".")) setDisplay(base + ".");
      setReset(false);
      return;
    }

    // digit
    if (reset || display === "0") {
      setDisplay(val);
      setReset(false);
    } else {
      if (display.length < 12) setDisplay(display + val);
    }
  };

  const formatDisplay = (d) => {
    if (d.length > 10) return parseFloat(d).toExponential(4);
    return d;
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        {/* Brand label */}
        <div style={styles.brand}>CALC-7000</div>

        {/* Display */}
        <div style={{ ...styles.display, background: flash ? "#e8ff3a" : "#d6f03a" }}>
          <div style={styles.displaySub}>{op ? `${prev} ${op}` : "\u00a0"}</div>
          <div style={styles.displayMain}>{formatDisplay(display)}</div>
        </div>

        {/* Buttons */}
        <div style={styles.grid}>
          {buttons.map((row, ri) =>
            row.map((btn, bi) => {
              const wide = btn === "0";
              const accent = isOperator(btn) || btn === "=";
              const light = ["C", "±", "%"].includes(btn);
              return (
                <button
                  key={`${ri}-${bi}`}
                  onClick={() => handleButton(btn)}
                  style={{
                    ...styles.btn,
                    ...(wide ? styles.btnWide : {}),
                    ...(accent ? styles.btnAccent : {}),
                    ...(light ? styles.btnLight : {}),
                  }}
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform = "scale(0.93)";
                    e.currentTarget.style.boxShadow = "1px 1px 0px #000";
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = accent
                      ? "3px 3px 0px #000"
                      : light
                      ? "3px 3px 0px #000"
                      : "3px 3px 0px #000";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  {btn}
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div style={styles.footer}>MODELO INDUSTRIAL · 2026</div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Bebas+Neue&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #1a1a1a; }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#1a1a1a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Share Tech Mono', monospace",
  },
  wrapper: {
    background: "#2b2b2b",
    border: "3px solid #000",
    boxShadow: "8px 8px 0px #000",
    padding: "24px",
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  brand: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "13px",
    letterSpacing: "4px",
    color: "#e8ff3a",
    textAlign: "center",
    borderBottom: "2px solid #444",
    paddingBottom: "10px",
  },
  display: {
    background: "#d6f03a",
    border: "2px solid #000",
    boxShadow: "3px 3px 0px #000",
    padding: "12px 16px",
    minHeight: "84px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-end",
    transition: "background 0.08s",
  },
  displaySub: {
    fontSize: "12px",
    color: "#555",
    fontFamily: "'Share Tech Mono', monospace",
    minHeight: "16px",
  },
  displayMain: {
    fontSize: "38px",
    fontFamily: "'Share Tech Mono', monospace",
    color: "#111",
    letterSpacing: "-1px",
    lineHeight: 1,
    wordBreak: "break-all",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
  },
  btn: {
    background: "#3d3d3d",
    border: "2px solid #000",
    boxShadow: "3px 3px 0px #000",
    color: "#f0f0f0",
    fontSize: "18px",
    fontFamily: "'Share Tech Mono', monospace",
    padding: "16px 0",
    cursor: "pointer",
    transition: "transform 0.07s, box-shadow 0.07s",
    textAlign: "center",
  },
  btnWide: {
    gridColumn: "span 2",
  },
  btnAccent: {
    background: "#e8ff3a",
    color: "#111",
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "22px",
    letterSpacing: "1px",
  },
  btnLight: {
    background: "#555",
    color: "#e8ff3a",
  },
  footer: {
    fontSize: "9px",
    letterSpacing: "3px",
    color: "#555",
    textAlign: "center",
    borderTop: "1px solid #444",
    paddingTop: "10px",
  },
};
