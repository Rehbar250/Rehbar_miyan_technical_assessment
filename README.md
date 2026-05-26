# VectorShift Frontend Technical Assessment

A modern AI workflow pipeline builder built with **React, React Flow, Tailwind CSS, and FastAPI**.

This project was developed as part of the VectorShift Frontend Technical Assessment with a strong focus on:

* Scalable frontend architecture
* Reusable node abstraction
* Modern UI/UX design
* Dynamic text parsing
* Backend DAG validation
* Clean and maintainable code structure

---

# ✨ Features

## ✅ Node Abstraction System

Built a reusable and scalable node architecture using a shared `BaseNode` component.

### Included Nodes

* Input Node
* Output Node
* LLM Node
* Text Node
* Image Node
* PDF Node
* API Node
* Database Node
* Email Node

Each node shares reusable logic while maintaining unique styling and behavior.

---

## 🎨 Modern UI/UX Redesign

Completely redesigned the default assessment UI into a premium AI workflow platform inspired by:

* Linear
* Framer
* Vercel AI
* Figma
* Raycast

### UI Enhancements

* Modern dark theme
* Glassmorphism effects
* Gradient highlights
* Animated interactions
* Responsive layout
* Premium workflow canvas
* Custom React Flow styling
* Floating sidebar and controls
* Smooth transitions and hover effects

---

## 🧠 Dynamic Text Node Logic

### Auto Expanding Text Area

The Text Node dynamically resizes based on user input for better readability.

### Variable Parsing

Supports dynamic variable detection using:

```txt
{{variableName}}
```

Example:

```txt
Hello {{name}} from {{company}}
```

Automatically creates dynamic input handles for:

* `name`
* `company`

---

## 🔗 Backend Integration

Integrated frontend with FastAPI backend.

### Pipeline Validation

On submit:

* Sends nodes and edges to backend
* Calculates:

  * Total nodes
  * Total edges
  * DAG validation

### Example Response

```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

Results are displayed using a polished UI feedback modal/toast.

---

# 🛠️ Tech Stack

## Frontend

* React
* React Flow
* Tailwind CSS
* Framer Motion

## Backend

* Python
* FastAPI

---

# 📁 Project Structure

```bash
frontend/
├── src/
│   ├── components/
│   ├── nodes/
│   ├── hooks/
│   ├── utils/
│   ├── styles/
│   ├── services/
│   └── constants/

backend/
├── main.py
```

---

# 🚀 Getting Started

## 1. Clone Repository

```bash
git clone https://github.com/Rehbar250/Rehbar_miyan_technical_assessment.git
cd Rehbar_miyan_technical_assessment
```

---

# ▶️ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```txt
http://localhost:3000
```

---

# ▶️ Backend Setup

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```

Backend runs on:

```txt
http://127.0.0.1:8000
```

---

# 🧪 Assessment Requirements Covered

| Requirement               | Status |
| ------------------------- | ------ |
| Node Abstraction          | ✅      |
| 5 Additional Nodes        | ✅      |
| Modern UI Styling         | ✅      |
| Dynamic Text Resize       | ✅      |
| Variable Parsing          | ✅      |
| Dynamic Handles           | ✅      |
| Backend Integration       | ✅      |
| DAG Validation            | ✅      |
| User-Friendly Feedback UI | ✅      |

---

# 🎯 Focus Areas

This project emphasizes:

* Frontend architecture
* Component reusability
* Product-focused UI/UX
* Scalability
* Clean code practices
* Developer experience

---

# 👨‍💻 Author

Developed by Rehbar Miyan as part of the VectorShift Frontend Technical Assessment.
