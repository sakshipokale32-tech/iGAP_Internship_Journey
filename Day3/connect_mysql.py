
import mysql.connector

# Establish connection
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root"
)

if conn.is_connected():
    print("MySQL connected successfully!")
