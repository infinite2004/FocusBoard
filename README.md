# FocusBoard 🎯

A local-first Kanban-style task board with AI helpers. Create, organize, and enhance your tasks with the power of AI - all running locally on your machine.

![FocusBoard](https://img.shields.io/badge/Status-MVP-green)
![React](https://img.shields.io/badge/React-18+-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)

## ✨ Features

- **🎯 Kanban Board**: Drag and drop tasks between To Do, Doing, and Done columns
- **🤖 AI Helpers**: Rewrite tasks, get summaries, and priority suggestions
- **💾 Local-First**: All data stored locally - no sign-in required
- **🎨 Modern UI**: Clean, responsive design with Tailwind CSS
- **⚡ Fast**: Built with React + Vite and FastAPI

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- Python 3.8+
- (Optional) OpenAI API key for AI features

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo>
   cd FocusBoard
   npm run install:all
   ```

2. **Set up AI features (optional):**
   ```bash
   cd backend
   cp env.example .env
   # Edit .env and add your OpenAI API key
   ```

3. **Start the application:**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000

## 🎮 Usage

### Basic Task Management

1. **Create Tasks**: Click "Add Task" to create new tasks
2. **Edit Tasks**: Click the edit icon on any task card
3. **Delete Tasks**: Click the trash icon on any task card
4. **Move Tasks**: Drag and drop tasks between columns

### AI Features

- **Rewrite**: Make tasks more actionable and specific
- **Summarize**: Get concise summaries of your tasks
- **Priority**: Get AI-suggested priority levels with reasoning

## 🏗️ Architecture

```
FocusBoard/
├── frontend/          # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── types.ts       # TypeScript definitions
│   │   └── api.ts         # API service layer
├── backend/           # FastAPI + Python
│   ├── main.py        # API endpoints
│   ├── requirements.txt
│   └── tasks.json     # Local data storage
└── package.json       # Root package management
```

## 🔧 Development

### Frontend Development
```bash
cd frontend
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Backend Development
```bash
cd backend
python -m uvicorn main:app --reload --port 8000
```

### API Documentation
Visit http://localhost:8000/docs for interactive API documentation.

## 🎯 Roadmap

### MVP ✅
- [x] Kanban board with 3 columns
- [x] Drag and drop functionality
- [x] Task CRUD operations
- [x] AI helpers (rewrite, summarize, prioritize)
- [x] Local JSON storage
- [x] Modern UI with Tailwind CSS

### Future Features 🚀
- [ ] Markdown support in task descriptions
- [ ] Export tasks to .md or .json
- [ ] Persona-based summaries (Manager view, Personal notes)
- [ ] Focus Mode (today's tasks only)
- [ ] Task templates
- [ ] Due dates and reminders
- [ ] Task search and filtering
- [ ] Dark mode
- [ ] Mobile app (React Native)

## 🤖 AI Integration

FocusBoard supports multiple AI providers:

- **OpenAI GPT**: Set `OPENAI_API_KEY` in `.env`
- **Local Models**: Compatible with Ollama (phi3-mini, mistral)
- **Fallback**: Works without AI - graceful degradation

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create new task |
| PUT | `/tasks/{id}` | Update task |
| DELETE | `/tasks/{id}` | Delete task |
| POST | `/ai/analyze` | AI task analysis |

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- @dnd-kit (drag and drop)
- Lucide React (icons)

**Backend:**
- FastAPI (Python web framework)
- Pydantic (data validation)
- OpenAI API (AI features)
- JSON file storage

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 💡 Inspiration

Built as a local-first alternative to Trello/Notion with AI-powered task enhancement. Perfect for developers who want control over their data while leveraging AI for productivity.

---

**Happy tasking! 🎯**
