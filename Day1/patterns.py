n=5
print("Right Angled Triangle")
for i in range(1,n+1):
    for j in range(1,i+1):
        print("*",end="")
    print()

print("Inverted Right Angled Triangle")
for i in range(n,0,-1):
    for j in range(1,i+1):
        print("*",end="")
    print()

print("pyramid pattern")
for i in range(1,n+1):
    for j in range(n-i):
            print(" ",end="")
    for j in range(1,i*2):
            print("*",end="")
    print()

print("Diamond Pattern")

for i in range(1,n+1):
    for j in range(n-i):
            print(" ",end="")
    for j in range(1,i*2):
            print("*",end="")
    print()

for i in range(n-1,0,-1):
    for j in range(n-i):
        print(" ",end="")
    for j in range(1,i*2):
        print("*",end="")
    print()    