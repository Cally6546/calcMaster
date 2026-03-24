import React, { useState, useCallback, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { motion, AnimatePresence } from "framer-motion";

const DEVELOPER = "Galson Ngeywo";
const PHONE = "0769192708";

type Theme = "light" | "dark" | "aurora" | "sunset" | "midnight" | "forest";

interface ThemeColors {
  background: string;
  cardBg: string;
  cardBorder: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  buttonNumber: string;
  buttonOperator: string;
  buttonAction: string;
  buttonEquals: string;
  accent: string;
  accentSolid: string;
}

const themes: Record<Theme, ThemeColors> = {
  light: {
    background: "bg-gradient-to-br from-slate-50 via-white to-gray-100",
    cardBg: "bg-white/95",
    cardBorder: "border-gray-200",
    text: "text-slate-900",
    textSecondary: "text-slate-500",
    textTertiary: "text-slate-400",
    buttonNumber: "bg-white border border-gray-300 text-slate-800 shadow-sm active:bg-gray-100",
    buttonOperator: "bg-indigo-50 border border-indigo-200 text-indigo-700 active:bg-indigo-100",
    buttonAction: "bg-gray-100 border border-gray-300 text-slate-600 active:bg-gray-200",
    buttonEquals: "bg-gradient-to-br from-indigo-600 to-purple-600 text-white border-0 shadow-lg",
    accent: "from-indigo-600 to-purple-600",
    accentSolid: "#6366f1",
  },
  dark: {
    background: "bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900",
    cardBg: "bg-slate-800/95",
    cardBorder: "border-slate-600",
    text: "text-white",
    textSecondary: "text-slate-300",
    textTertiary: "text-slate-400",
    buttonNumber: "bg-slate-700 border border-slate-500 text-white active:bg-slate-600",
    buttonOperator: "bg-indigo-900/60 border border-indigo-500 text-indigo-200 active:bg-indigo-800/60",
    buttonAction: "bg-slate-700 border border-slate-500 text-slate-200 active:bg-slate-600",
    buttonEquals: "bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0 shadow-lg",
    accent: "from-indigo-400 to-purple-400",
    accentSolid: "#818cf8",
  },
  aurora: {
    background: "bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]",
    cardBg: "bg-black/25",
    cardBorder: "border-teal-600/40",
    text: "text-white",
    textSecondary: "text-teal-200",
    textTertiary: "text-teal-300/50",
    buttonNumber: "bg-white/10 border border-white/20 text-white active:bg-white/20",
    buttonOperator: "bg-teal-500/20 border border-teal-400/50 text-teal-200 active:bg-teal-500/30",
    buttonAction: "bg-white/7 border border-white/15 text-slate-300 active:bg-white/15",
    buttonEquals: "bg-gradient-to-br from-teal-500 to-indigo-500 text-white border-0 shadow-lg",
    accent: "from-teal-400 to-indigo-400",
    accentSolid: "#14b8a6",
  },
  sunset: {
    background: "bg-gradient-to-br from-orange-900 via-red-800 to-rose-900",
    cardBg: "bg-black/25",
    cardBorder: "border-orange-500/40",
    text: "text-white",
    textSecondary: "text-orange-200",
    textTertiary: "text-orange-300/50",
    buttonNumber: "bg-white/10 border border-white/20 text-white active:bg-white/20",
    buttonOperator: "bg-orange-500/25 border border-orange-400/50 text-orange-200 active:bg-orange-500/35",
    buttonAction: "bg-white/7 border border-white/15 text-slate-300 active:bg-white/15",
    buttonEquals: "bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-lg",
    accent: "from-orange-400 to-red-400",
    accentSolid: "#f97316",
  },
  midnight: {
    background: "bg-gradient-to-br from-indigo-950 via-purple-950 to-violet-950",
    cardBg: "bg-black/30",
    cardBorder: "border-indigo-600/40",
    text: "text-white",
    textSecondary: "text-indigo-200",
    textTertiary: "text-indigo-300/50",
    buttonNumber: "bg-white/10 border border-white/20 text-white active:bg-white/20",
    buttonOperator: "bg-purple-500/25 border border-purple-400/50 text-purple-200 active:bg-purple-500/35",
    buttonAction: "bg-white/7 border border-white/15 text-slate-300 active:bg-white/15",
    buttonEquals: "bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0 shadow-lg",
    accent: "from-indigo-400 to-purple-400",
    accentSolid: "#818cf8",
  },
  forest: {
    background: "bg-gradient-to-br from-emerald-950 via-green-900 to-lime-950",
    cardBg: "bg-black/25",
    cardBorder: "border-emerald-600/40",
    text: "text-white",
    textSecondary: "text-emerald-200",
    textTertiary: "text-emerald-300/50",
    buttonNumber: "bg-white/10 border border-white/20 text-white active:bg-white/20",
    buttonOperator: "bg-emerald-500/25 border border-emerald-400/50 text-emerald-200 active:bg-emerald-500/35",
    buttonAction: "bg-white/7 border border-white/15 text-slate-300 active:bg-white/15",
    buttonEquals: "bg-gradient-to-br from-emerald-500 to-green-600 text-white border-0 shadow-lg",
    accent: "from-emerald-400 to-green-400",
    accentSolid: "#10b981",
  },
};

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "number" | "operator" | "action" | "equals";
  span?: 1 | 2 | 3;
  theme: Theme;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = "number", span = 1, theme }) => {
  const variantStyles = {
    number:   themes[theme].buttonNumber,
    operator: themes[theme].buttonOperator,
    action:   themes[theme].buttonAction,
    equals:   themes[theme].buttonEquals,
  };
  const spanClasses: Record<number, string> = { 1: "col-span-1", 2: "col-span-2", 3: "col-span-3" };

  const textStyle: React.CSSProperties =
    variant === "equals"
      ? { fontFamily: "'DM Sans', sans-serif", fontSize: 26, fontWeight: 300, letterSpacing: 2 }
      : variant === "operator"
      ? { fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 500 }
      : variant === "action"
      ? { fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: 0.5 }
      : { fontFamily: "'DM Mono', monospace", fontSize: 20, fontWeight: 500 };

  return (
    <motion.button
      whileTap={{ scale: 0.89 }}
      transition={{ type: "spring", stiffness: 600, damping: 35 }}
      onClick={onClick}
      className={`
        ${spanClasses[span]} w-full h-full
        rounded-2xl flex items-center justify-center
        select-none touch-manipulation
        transition-colors duration-100
        ${variantStyles[variant]}
      `}
    >
      <span style={textStyle}>{label}</span>
    </motion.button>
  );
};

const themeOrder: Theme[] = ["light", "dark", "aurora", "sunset", "midnight", "forest"];

const Calculator: React.FC = () => {
  const [theme, setTheme] = useState<Theme>("aurora");
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<Array<{ expr: string; result: string }>>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleInput = useCallback((value: string) => {
    setError(null);
    if (value === "C") {
      setExpression(""); setDisplay("0"); setJustEvaluated(false); return;
    }
    if (value === "⌫") {
      if (justEvaluated) { setExpression(""); setDisplay("0"); setJustEvaluated(false); return; }
      const next = expression.slice(0, -1);
      setExpression(next); setDisplay(next || "0"); return;
    }
    setJustEvaluated(false);
    let next = expression;
    if (justEvaluated && /[0-9(]/.test(value)) next = "";
    const lastIsOp = /[+\-*/^]/.test(next.slice(-1));
    const valIsOp  = /[+\-*/^]/.test(value);
    next = (valIsOp && lastIsOp) ? next.slice(0, -1) + value : next + value;
    setExpression(next);
    setDisplay(next || "0");
  }, [expression, justEvaluated]);

  const calculate = useCallback(async () => {
    if (!expression || isCalculating) return;
    if (/[+\-*/^]$/.test(expression)) {
      setError("Incomplete expression");
      setTimeout(() => setError(null), 2000);
      return;
    }
    setIsCalculating(true); setError(null);
    try {
      const res = await invoke<string>("evaluate_expression", { expr: expression });
      let fmt = res;
      if (!isNaN(parseFloat(res))) {
        const n = parseFloat(res);
        fmt = n % 1 === 0 ? n.toString() : n.toFixed(10).replace(/\.?0+$/, "");
      }
      setHistory(prev => [
        { expr: expression.replace(/\*/g, "×").replace(/\//g, "÷"), result: fmt },
        ...prev,
      ].slice(0, 10));
      setDisplay(fmt); setExpression(fmt); setJustEvaluated(true);
    } catch {
      setError("Invalid expression");
      setTimeout(() => { setError(null); setDisplay("0"); setExpression(""); }, 2000);
    } finally {
      setIsCalculating(false);
    }
  }, [expression, isCalculating]);

  const cycleTheme = () =>
    setTheme(prev => themeOrder[(themeOrder.indexOf(prev) + 1) % themeOrder.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      if (/^[0-9.]$/.test(k)) handleInput(k);
      else if (["+", "-", "*", "/", "^", "(", ")"].includes(k)) handleInput(k);
      else if (k === "Enter" || k === "=") { e.preventDefault(); calculate(); }
      else if (k === "Escape") handleInput("C");
      else if (k === "Backspace") { e.preventDefault(); handleInput("⌫"); }
      else if (k === "h") setShowHistory(p => !p);
      else if (k === "t") cycleTheme();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleInput, calculate]);

  const fmtExpr = expression.replace(/\*/g, "×").replace(/\//g, "÷");
  const t = themes[theme];

  const displayFontSize =
    display.length > 16 ? 22
    : display.length > 12 ? 28
    : display.length > 8  ? 36
    : display.length > 5  ? 44
    : 56;

  return (
    <>
      {/* Google Fonts — DM Sans + DM Mono */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        html, body, #root { height: 100%; margin: 0; padding: 0; }
        * { box-sizing: border-box; }
      `}</style>

      <div
        className={`${t.background}`}
        style={{
          height: "100dvh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          paddingTop: "env(safe-area-inset-top, 24px)",
          paddingBottom: "env(safe-area-inset-bottom, 8px)",
          paddingLeft: "env(safe-area-inset-left, 0px)",
          paddingRight: "env(safe-area-inset-right, 0px)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            maxWidth: 430,
            width: "100%",
            margin: "0 auto",
            padding: "10px 14px 6px",
            minHeight: 0,
          }}
        >

          {/* ── Header ── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexShrink: 0 }}>
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 20,
                  background: `linear-gradient(90deg, ${t.accentSolid}, #a78bfa)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                CalcMaster
              </div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>
                Power Calculator
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setShowHistory(!showHistory)}
                className={`${t.cardBg} border ${t.cardBorder} ${t.textSecondary}`}
                style={{ width: 34, height: 34, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.07)", border: "0.5px solid rgba(255,255,255,0.15)" }}
              >
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <circle cx="12" cy="12" r="9"/><path strokeLinecap="round" d="M12 8v4l3 3"/>
                </svg>
              </button>
              <button
                onClick={cycleTheme}
                style={{ width: 34, height: 34, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.07)", border: "0.5px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)" }}
              >
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <circle cx="12" cy="12" r="3"/><path strokeLinecap="round" d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.5-7.5-1.5 1.5M5.5 18.5l1.5-1.5m0-11L5.5 5.5M18.5 18.5l-1.5-1.5"/>
                </svg>
              </button>
            </div>
          </div>

          {/* ── History panel (inline) ── */}
          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: "hidden", flexShrink: 0, marginBottom: 10, borderRadius: 14, border: "0.5px solid rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.3)" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>History</span>
                  <button onClick={() => setShowHistory(false)} style={{ color: "rgba(255,255,255,0.4)", background: "none", border: "none" }}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                  </button>
                </div>
                <div style={{ maxHeight: 150, overflowY: "auto" }}>
                  {history.length === 0 ? (
                    <div style={{ padding: "14px", textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
                      No calculations yet
                    </div>
                  ) : history.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => { setExpression(item.result); setDisplay(item.result); setJustEvaluated(true); setShowHistory(false); }}
                      style={{ width: "100%", padding: "8px 12px", textAlign: "left", background: "none", border: "none", borderBottom: "0.5px solid rgba(255,255,255,0.06)", cursor: "pointer" }}
                    >
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.3)" }}>{item.expr} =</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#fff" }}>{item.result}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Display — flex:1 so it expands to fill remaining space ── */}
          <div
            className={`${t.cardBg} border ${t.cardBorder}`}
            style={{
              flex: 1,
              minHeight: 0,
              borderRadius: 18,
              marginBottom: 10,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "16px 18px",
              overflow: "hidden",
            }}
          >
            {/* Hint pills */}
            <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
              {["xʸ = power", "( ) = group"].map(label => (
                <span
                  key={label}
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 9,
                    color: t.accentSolid,
                    border: `0.5px solid ${t.accentSolid}40`,
                    borderRadius: 20,
                    padding: "2px 8px",
                    opacity: 0.7,
                  }}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Expression trail */}
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 11,
                color: "rgba(255,255,255,0.25)",
                textAlign: "right",
                marginBottom: 4,
                minHeight: 16,
                wordBreak: "break-all",
              }}
            >
              {fmtExpr || " "}
            </div>

            {/* Main number */}
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 200,
                fontSize: displayFontSize,
                color: "#fff",
                textAlign: "right",
                lineHeight: 1.05,
                wordBreak: "break-all",
                letterSpacing: -1,
                transition: "font-size 0.15s ease",
              }}
            >
              {display}
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#f87171", marginTop: 6, textAlign: "right" }}
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Button grid — fixed height rows ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "repeat(6, 52px)",
              gap: 7,
              flexShrink: 0,
            }}
          >
            <Button label="AC"  onClick={() => handleInput("C")}  variant="action"   theme={theme} />
            <Button label="⌫"   onClick={() => handleInput("⌫")}  variant="action"   theme={theme} />
            <Button label="("   onClick={() => handleInput("(")}  variant="operator" theme={theme} />
            <Button label=")"   onClick={() => handleInput(")")}  variant="operator" theme={theme} />

            <Button label="7"   onClick={() => handleInput("7")}  theme={theme} />
            <Button label="8"   onClick={() => handleInput("8")}  theme={theme} />
            <Button label="9"   onClick={() => handleInput("9")}  theme={theme} />
            <Button label="/"   onClick={() => handleInput("/")}  variant="operator" theme={theme} />

            <Button label="4"   onClick={() => handleInput("4")}  theme={theme} />
            <Button label="5"   onClick={() => handleInput("5")}  theme={theme} />
            <Button label="6"   onClick={() => handleInput("6")}  theme={theme} />
            <Button label="×"   onClick={() => handleInput("*")}  variant="operator" theme={theme} />

            <Button label="1"   onClick={() => handleInput("1")}  theme={theme} />
            <Button label="2"   onClick={() => handleInput("2")}  theme={theme} />
            <Button label="3"   onClick={() => handleInput("3")}  theme={theme} />
            <Button label="−"   onClick={() => handleInput("-")}  variant="operator" theme={theme} />

            <Button label="0"   onClick={() => handleInput("0")}  span={2} theme={theme} />
            <Button label="."   onClick={() => handleInput(".")}  theme={theme} />
            <Button label="+"   onClick={() => handleInput("+")}  variant="operator" theme={theme} />

            <Button label="xʸ"  onClick={() => handleInput("^")}  variant="operator" theme={theme} />
            <Button label="="   onClick={calculate}               variant="equals"   span={3} theme={theme} />
          </div>

          {/* ── Footer ── */}
          <div style={{ flexShrink: 0, marginTop: 6, textAlign: "center" }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 8, color: "rgba(255,255,255,0.15)", letterSpacing: 1.5 }}>
              {DEVELOPER} · {PHONE}
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Calculator;
