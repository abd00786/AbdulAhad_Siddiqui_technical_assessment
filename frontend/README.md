# 🎨 VectorShift Frontend Technical Assessment

A **No-Code Pipeline Builder** built with **React + FastAPI** that allows users to visually create and validate data workflows using a drag-and-drop node interface.

---

# 🚀 Features

- Drag & drop **node-based pipeline editor**
- **Dynamic node connections**
- **Text node with variable extraction** (`{{variable}}`)
- **Automatic node resizing**
- **DAG validation** (detect circular pipelines)
- **Toast notifications**
- **Modern responsive UI**

---

# 🛠 Tech Stack

## Frontend
- React 18
- ReactFlow
- Zustand
- CSS3

## Backend
- FastAPI
- Python
- Pydantic

---

# 📁 Project Structure

```
frontend_technical_assessment/

frontend/
 ├── components/
 │   └── Toast.js
 ├── nodes/
 │   ├── baseNode.js
 │   ├── inputNode.js
 │   ├── outputNode.js
 │   ├── textNode.js
 │   ├── mathNode.js
 │   ├── filterNode.js
 │   ├── apiNode.js
 │   ├── llmNode.js
 │   ├── loggerNode.js
 │   └── timerNode.js
 ├── App.js
 ├── ui.js
 ├── store.js
 ├── toolbar.js
 └── submit.js

backend/
 └── main.py
```

---

# ⚙️ Installation

## Frontend

```bash
cd frontend
npm install
npm start
```

Runs at:

```
http://localhost:3000
```

---

## Backend

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload --port 8000
```

Runs at:

```
http://localhost:8000
```

---

# 📊 Node Types

| Node | Purpose |
|-----|------|
| Input | Pipeline start |
| Output | Pipeline end |
| Text | Template text with variables |
| Math | Mathematical operations |
| Filter | Conditional filtering |
| API | External API integration |
| LLM | AI/Language model processing |
| Logger | Debugging/logging |
| Timer | Time-based trigger |

---

# 🔗 API Endpoint

### POST `/pipelines/parse`

Request Example:

```json
{
  "nodes": [
    {"id": "node1"},
    {"id": "node2"}
  ],
  "edges": [
    {"source": "node1", "target": "node2"}
  ]
}
```

Response Example:

```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

---

# 👨‍💻 Author

VectorShift Frontend Technical Assessment  
Abdul Ahad Siddiqui
React + FastAPI Project  
March 2026