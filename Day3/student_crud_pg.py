
import psycopg

# Database connection
conn = psycopg.connect(
    host="localhost",
    port=5432,
    dbname="python_practice",
    user="postgres",
    password="root"
)

cur = conn.cursor()

# Create table
cur.execute("""
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    city VARCHAR(50)
)
""")

conn.commit()

print("Student table created successfully!")

#students = [
 #   ("Sakshi",18,"Sangli"),
  #  ("Rahul", 20, "Kolhapur"),
   # ("Priya", 21, "Sangli"),
    #("Amit", 19, "Pune")
#]

# INSERT operation
#cur.executemany("""
#INSERT INTO students (name, age, city) 
#VALUES (%s, %s, %s)"""
#,students
#)

#conn.commit()
#print("Record inserted successfully!")

# DISPLAY operation
cur.execute("SELECT * FROM students")

records = cur.fetchall()

print("\nStudent Records:")

for row in records:
    print(row)

# UPDATE operation
cur.execute("""
UPDATE students
SET city = %s, age =%s
WHERE id = %s
""", ("Pune",21, 7))

conn.commit()
print("\nRecord updated successfully!")

# DELETE operation
cur.execute("""
DELETE FROM students
WHERE id = %s
""", (2,))

conn.commit()
print("Record deleted successfully!")

# Close connection
cur.close()
conn.close()
