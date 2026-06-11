from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from mangum import Mangum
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

class Resource(BaseModel):
    name: str
    role: str
    department: str
    allocation: int
    status: str

class Deliverable(BaseModel):
    projectId: int
    title: str
    owner: str
    status: str
    dueDate: str
    progress: int

class Budget(BaseModel):
    projectId: int
    plannedBudget: float
    actualSpend: float
    remainingBudget: float

def format_project(row):
    return {
        "id": row[0],
        "name": row[1],
        "department": row[2],
        "status": row[3],
        "deadline": str(row[4]),
        "budgetUsed": row[5],
    }


def format_budget(row):
    return {
        "id": row[0],
        "projectId": row[1],
        "plannedBudget": float(row[2]),
        "actualSpend": float(row[3]),
        "remainingBudget": float(row[4]),
    }


def format_resource(row):
    return {
        "id": row[0],
        "name": row[1],
        "role": row[2],
        "department": row[3],
        "allocation": row[4],
        "status": row[5],
    }


def format_deliverable(row):
    return {
        "id": row[0],
        "projectId": row[1],
        "title": row[2],
        "owner": row[3],
        "status": row[4],
        "dueDate": str(row[5]),
        "progress": row[6],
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
        project.budgetUsed,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    return format_project(row)


@app.put("/projects/{project_id}")
def update_project(project_id: int, project: Project):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE projects
        SET name = %s,
            department = %s,
            status = %s,
            deadline = %s,
            budget_used = %s
        WHERE id = %s
        RETURNING id, name, department, status, deadline, budget_used
    """, (
        project.name,
        project.department,
        project.status,
        project.deadline,
        project.budgetUsed,
        project_id,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Project not found")

    return format_project(row)


@app.delete("/projects/{project_id}")
def delete_project(project_id: int):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM projects
        WHERE id = %s
        RETURNING id
    """, (project_id,))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Project not found")

    return {"message": f"Project {project_id} deleted successfully"}


@app.get("/deliverables")
def get_deliverables():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, project_id, title, owner, status, due_date, progress
        FROM deliverables
        ORDER BY id
    """)

    rows = cursor.fetchall()

    cursor.close()
    conn.close()

    return [format_deliverable(row) for row in rows]


@app.post("/deliverables")
def create_deliverable(deliverable: Deliverable):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO deliverables (project_id, title, owner, status, due_date, progress)
        VALUES (%s, %s, %s, %s, %s, %s)
        RETURNING id, project_id, title, owner, status, due_date, progress
    """, (
        deliverable.projectId,
        deliverable.title,
        deliverable.owner,
        deliverable.status,
        deliverable.dueDate,
        deliverable.progress,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    return format_deliverable(row)


@app.put("/deliverables/{deliverable_id}")
def update_deliverable(deliverable_id: int, deliverable: Deliverable):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE deliverables
        SET project_id = %s,
            title = %s,
            owner = %s,
            status = %s,
            due_date = %s,
            progress = %s
        WHERE id = %s
        RETURNING id, project_id, title, owner, status, due_date, progress
    """, (
        deliverable.projectId,
        deliverable.title,
        deliverable.owner,
        deliverable.status,
        deliverable.dueDate,
        deliverable.progress,
        deliverable_id,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Deliverable not found")

    return format_deliverable(row)


@app.delete("/deliverables/{deliverable_id}")
def delete_deliverable(deliverable_id: int):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM deliverables
        WHERE id = %s
        RETURNING id
    """, (deliverable_id,))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Deliverable not found")

    return {"message": f"Deliverable {deliverable_id} deleted successfully"}


@app.get("/dashboard/stats")
def dashboard_stats():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM projects")
    total_projects = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM projects WHERE status = 'AT_RISK'")
    at_risk_projects = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM deliverables")
    total_deliverables = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM deliverables WHERE status = 'COMPLETED'")
    completed_deliverables = cursor.fetchone()[0]

    cursor.close()
    conn.close()

    return {
        "totalProjects": total_projects,
        "atRiskProjects": at_risk_projects,
        "totalDeliverables": total_deliverables,
        "completedDeliverables": completed_deliverables,
    }


@app.get("/resources")
def get_resources():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, name, role, department, allocation, status
        FROM resources
        ORDER BY id
    """)

    rows = cursor.fetchall()

    cursor.close()
    conn.close()

    return [format_resource(row) for row in rows]


@app.post("/resources")
def create_resource(resource: Resource):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO resources (name, role, department, allocation, status)
        VALUES (%s, %s, %s, %s, %s)
        RETURNING id, name, role, department, allocation, status
    """, (
        resource.name,
        resource.role,
        resource.department,
        resource.allocation,
        resource.status,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    return format_resource(row)


@app.put("/resources/{resource_id}")
def update_resource(resource_id: int, resource: Resource):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE resources
        SET name = %s,
            role = %s,
            department = %s,
            allocation = %s,
            status = %s
        WHERE id = %s
        RETURNING id, name, role, department, allocation, status
    """, (
        resource.name,
        resource.role,
        resource.department,
        resource.allocation,
        resource.status,
        resource_id,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Resource not found")

    return format_resource(row)


@app.delete("/resources/{resource_id}")
def delete_resource(resource_id: int):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM resources
        WHERE id = %s
        RETURNING id
    """, (resource_id,))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Resource not found")

    return {"message": f"Resource {resource_id} deleted successfully"}

@app.get("/budgets")
def get_budgets():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, project_id, planned_budget, actual_spend, remaining_budget
        FROM budgets
        ORDER BY id
    """)

    rows = cursor.fetchall()

    cursor.close()
    conn.close()

    return [format_budget(row) for row in rows]


@app.post("/budgets")
def create_budget(budget: Budget):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO budgets (project_id, planned_budget, actual_spend, remaining_budget)
        VALUES (%s, %s, %s, %s)
        RETURNING id, project_id, planned_budget, actual_spend, remaining_budget
    """, (
        budget.projectId,
        budget.plannedBudget,
        budget.actualSpend,
        budget.remainingBudget,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    return format_budget(row)


@app.put("/budgets/{budget_id}")
def update_budget(budget_id: int, budget: Budget):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE budgets
        SET project_id = %s,
            planned_budget = %s,
            actual_spend = %s,
            remaining_budget = %s
        WHERE id = %s
        RETURNING id, project_id, planned_budget, actual_spend, remaining_budget
    """, (
        budget.projectId,
        budget.plannedBudget,
        budget.actualSpend,
        budget.remainingBudget,
        budget_id,
    ))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Budget record not found")

    return format_budget(row)


@app.delete("/budgets/{budget_id}")
def delete_budget(budget_id: int):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM budgets
        WHERE id = %s
        RETURNING id
    """, (budget_id,))

    row = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Budget record not found")

    return {"message": f"Budget record {budget_id} deleted successfully"}


handler = Mangum(app)