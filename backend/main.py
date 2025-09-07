from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import json
import os
from datetime import datetime
import openai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="FocusBoard API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
class Task(BaseModel):
    id: str
    title: str
    description: Optional[str] = ""
    status: str  # "todo", "doing", "done"
    created_at: str
    updated_at: str

class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = ""

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None

class AIAnalysisRequest(BaseModel):
    text: str
    type: str  # "rewrite", "summarize", "prioritize"

class AIAnalysisResponse(BaseModel):
    result: str
    type: str

# Data storage
DATA_FILE = "tasks.json"

def load_tasks() -> List[Task]:
    """Load tasks from JSON file"""
    if not os.path.exists(DATA_FILE):
        return []
    
    try:
        with open(DATA_FILE, 'r') as f:
            data = json.load(f)
            return [Task(**task) for task in data]
    except Exception as e:
        print(f"Error loading tasks: {e}")
        return []

def save_tasks(tasks: List[Task]):
    """Save tasks to JSON file"""
    try:
        with open(DATA_FILE, 'w') as f:
            json.dump([task.dict() for task in tasks], f, indent=2)
    except Exception as e:
        print(f"Error saving tasks: {e}")
        raise HTTPException(status_code=500, detail="Failed to save tasks")

def generate_id() -> str:
    """Generate a unique ID for tasks"""
    return datetime.now().strftime("%Y%m%d%H%M%S%f")

# API Routes
@app.get("/")
async def root():
    return {"message": "FocusBoard API is running!"}

@app.get("/tasks", response_model=List[Task])
async def get_tasks():
    """Get all tasks"""
    return load_tasks()

@app.post("/tasks", response_model=Task)
async def create_task(task_data: TaskCreate):
    """Create a new task"""
    tasks = load_tasks()
    
    new_task = Task(
        id=generate_id(),
        title=task_data.title,
        description=task_data.description or "",
        status="todo",
        created_at=datetime.now().isoformat(),
        updated_at=datetime.now().isoformat()
    )
    
    tasks.append(new_task)
    save_tasks(tasks)
    
    return new_task

@app.put("/tasks/{task_id}", response_model=Task)
async def update_task(task_id: str, task_data: TaskUpdate):
    """Update a task"""
    tasks = load_tasks()
    
    for i, task in enumerate(tasks):
        if task.id == task_id:
            # Update fields if provided
            if task_data.title is not None:
                task.title = task_data.title
            if task_data.description is not None:
                task.description = task_data.description
            if task_data.status is not None:
                task.status = task_data.status
            
            task.updated_at = datetime.now().isoformat()
            tasks[i] = task
            save_tasks(tasks)
            
            return task
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.delete("/tasks/{task_id}")
async def delete_task(task_id: str):
    """Delete a task"""
    tasks = load_tasks()
    
    for i, task in enumerate(tasks):
        if task.id == task_id:
            del tasks[i]
            save_tasks(tasks)
            return {"message": "Task deleted successfully"}
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.post("/ai/analyze", response_model=AIAnalysisResponse)
async def analyze_task(request: AIAnalysisRequest):
    """Analyze task text using AI"""
    try:
        # Check if OpenAI API key is available
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            # Fallback to simple text processing
            return AIAnalysisResponse(
                result=f"AI analysis unavailable. Original text: {request.text}",
                type=request.type
            )
        
        openai.api_key = api_key
        
        # Create prompts based on analysis type
        prompts = {
            "rewrite": f"Rewrite this task to be more actionable and specific: {request.text}",
            "summarize": f"Provide a concise summary of this task: {request.text}",
            "prioritize": f"Analyze this task and suggest its priority level (High/Medium/Low) with reasoning: {request.text}"
        }
        
        prompt = prompts.get(request.type, f"Analyze this task: {request.text}")
        
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful task management assistant. Provide clear, actionable responses."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=200,
            temperature=0.7
        )
        
        result = response.choices[0].message.content.strip()
        
        return AIAnalysisResponse(
            result=result,
            type=request.type
        )
        
    except Exception as e:
        print(f"AI analysis error: {e}")
        return AIAnalysisResponse(
            result=f"AI analysis failed. Original text: {request.text}",
            type=request.type
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
