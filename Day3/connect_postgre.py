import psycopg

conn = psycopg.connect(
    host="localhost",
    port=5432,
    dbname="python_practice",
    user="postgres",
    password="root"
)

print("Python connected to PostgreSQL!")

conn.close()