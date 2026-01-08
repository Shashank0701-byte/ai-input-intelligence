# AI Input Intelligence (Prototype)

An experimental Chrome extension that explores **intent-aware sentence completion at the input layer**.

Instead of explicit prompts or chat interfaces, this project detects **typing pauses** and offers **inline ghost-text suggestions** while the user is writing.

## ✨ Features

- Pause-based intent detection
- Inline ghost-text suggestions
- Human-in-the-loop control (Tab to accept, Esc to dismiss)
- Works across textareas and contenteditable fields
- No background tracking, no memory, no logging

## 🧠 Core Idea

Autocomplete exists everywhere.

What doesn’t exist is a system that knows **when to autocomplete — and when to stay silent**.

This project explores that idea by moving AI assistance closer to the **point of input**, rather than the application layer.

## 🧪 Current Status

- Sentence continuation (rule-based mock AI)
- Chrome extension MVP
- Designed to later plug into real LLMs

## 🚀 How to Run

1. Clone the repository
2. Open `chrome://extensions`
3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select the project folder
6. Open any webpage with a textarea
7. Type and pause

## ⚠️ Note

This is a **personal experimental project**, not a production-ready tool.

---

## 📌 Future Ideas

- Cursor-accurate inline rendering
- Rewrite selected text
- LLM-powered suggestions
- Voice + text hybrid input
- Platform-native plugin version

---

Built for learning, exploration, and fun.
