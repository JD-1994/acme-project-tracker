@app.post("/init-db")
def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS projects (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          department VARCHAR(100) NOT NULL,
          status VARCHAR(50) NOT NULL,
          deadline DATE NOT NULL,
          budget_used VARCHAR(20) NOT NULL
        );
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS deliverables (
          id SERIAL PRIMARY KEY,
          project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
          title VARCHAR(150) NOT NULL,
          owner VARCHAR(100) NOT NULL,
          status VARCHAR(50) NOT NULL,
          due_date DATE NOT NULL,
          progress INTEGER NOT NULL
        );
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS resources (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          role VARCHAR(100) NOT NULL,
          department VARCHAR(100) NOT NULL,
          allocation INTEGER NOT NULL,
          status VARCHAR(50) NOT NULL
        );
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS budgets (
          id SERIAL PRIMARY KEY,
          project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
          planned_budget NUMERIC(12, 2) NOT NULL,
          actual_spend NUMERIC(12, 2) NOT NULL,
          remaining_budget NUMERIC(12, 2) NOT NULL
        );
    """)

    conn.commit()
    cursor.close()
    conn.close()

    return {"message": "Database initialized successfully"}

    handler = Mangum(app)