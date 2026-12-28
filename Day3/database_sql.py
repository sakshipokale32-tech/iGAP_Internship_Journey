import mysql.connector
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root" 
)

cur = conn.cursor()

cur.execute("CREATE DATABASE employee_db")

print("Database created successfully!")

cur.close()
conn.close()