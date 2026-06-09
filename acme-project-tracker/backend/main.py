from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from database import get_connection

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Project(BaseModel):
    name: str
    department: str
    status: str
    deadline: str
    budgetUsed: str

def format_project(row):
    return {
        "id": row[0],
        "name": row[1],
        "department": row[2],
        "status": row[3],
        "deadline": str(row[4]),
        "budgetUsed": row[5]
    }

@app.get("/")
def home():
    return {"message": "ACME Project Tracker API is running"}

@app.get("/projects")
def get_projects():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, name, department, status, deadline, budget_used
        FROM projects
        ORDER BY id
    """)

    rows = cursor.fetchall()

    cursor.close()
    conn.close()

    return [format_project(row) for row in rows]

@app.get("/projects/{project_id}")
def get_project(project_id: int):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, name, department, status, deadline, budget_used
        FROM projects
        WHERE id = %s
    """, (project_id,))

    row = cursor.fetchone()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Project not found")

    return format_project(row)

@app.post("/projects")
def create_project(project: Project):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO projects (name, department, status, deadline, budget_used)
        VALUES (%s, %s, %s, %s, %s)
        RETURNING id, name, department, status, deadline, budget_used
    """, (
        project.name,
        project.department,
        project.status,
        project.deadline,
        project.budgetUsed
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    return format_project(row)
