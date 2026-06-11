import os
import psycopg2

def get_connection():
    return psycopg2.connect(
        host=os.getenv("POSTGRES_HOST", "localhost"),
        port=os.getenv("POSTGRES_PORT", "5432"),
        database=os.getenv("POSTGRES_NAME", "acme_project_tracker"),
        user=os.getenv("POSTGRES_USER", "ba88caf0"),
        password=os.getenv("POSTGRES_PASS", "password"),
    )