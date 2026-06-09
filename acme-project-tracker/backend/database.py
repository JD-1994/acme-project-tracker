import psycopg2

def get_connection():
    return psycopg2.connect(
        host="localhost",
        database="acme_project_tracker",
        user="ba88caf0",
        password="password"
    )
