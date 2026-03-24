## Overview

CalcMaster is my first Rust project — a fully cross-platform calculator app
that pairs a React frontend with a hand-built Rust math engine.

Instead of using eval() or a library to process expressions like `2 + 3 × (4^2)`,
I implemented the **Shunting Yard Algorithm** from scratch in Rust. This algorithm,
invented by Edsger Dijkstra, converts infix expressions (the way humans write math)
into a form that computers can evaluate correctly — respecting operator precedence,
parentheses, and associativity automatically.

The result is a calculator that:
- Evaluates complex expressions like `(3 + 4) × 2^8 ÷ (1 + 1)` correctly
- Never crashes on invalid input — errors are caught in Rust and returned safely
- Runs natively on Windows, macOS, Linux, and Android from one codebase
- Feels instant — Rust processes expressions in microseconds

This project taught me tokenization, recursive data structures (AST),
Tauri's IPC bridge between Rust and JavaScript, and Android cross-compilation
targeting arm64, armv7, i686, and x86_64 architectures.

### Tech stack
- **Rust** — math engine (tokenizer → Shunting Yard → AST evaluator)
- **Tauri v2** — native shell, IPC bridge, Android/desktop packaging
- **React + TypeScript** — UI with 6 color themes and calculation history
- **Framer Motion** — button press animations
- **Tailwind CSS** — layout and styling
