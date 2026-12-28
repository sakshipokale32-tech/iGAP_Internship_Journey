# compound interest
p=int(input("Enter the principal amount: "))
r=int(input("Enter the rate of interest: "))
t=int(input("Enter the time in years: "))

CI=p*((1+r/100)**t)-p
print("Compound Interest is:",CI)