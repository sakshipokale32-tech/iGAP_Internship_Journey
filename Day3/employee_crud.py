import mysql.connector
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="employee_db"
)

cur = conn.cursor()

#create table
cur.execute(
    """
CREATE TABLE IF NOT EXISTS employee(
    id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(50),
     age  INT,
     salary DOUBLE 
)
"""
)
print("Table created sucessfully")
'''
emp=[
    ("Sakshi",30,50000),
    ("Satish",35,70000),
    ("Mithali",25,75000),
    ("Raj",31,45000),
    ("Madhura",40,50000)
]
#insert
cur.executemany("""
INSERT INTO employee (name,age,salary)
VALUES(%s,%s,%s)""",
emp
)
conn.commit()
print("Inserted sucessfully")
'''
#display
cur.execute("SELECT * FROM employee") 
records=cur.fetchall()
for row in records:
    print(row)

#update
cur.executemany("""
UPDATE employee 
SET age=%s
WHERE salary=%s
"""
,[(37,50000)]
)
conn.commit()
print("Update sucessfully")

#delete
dels=[(6,),(7,),(8,),(9,),(10,),(11,),(12,),(13,),(14,),(15,)]
cur.executemany("""
DELETE FROM employee
WHERE id=%s
"""
,dels           
)
conn.commit()
print("Deleted successfully")

cur.close()
conn.close()