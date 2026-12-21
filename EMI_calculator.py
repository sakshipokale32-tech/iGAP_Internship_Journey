principal=int(input("Enter principal amount:"))
rate=int(input("Enter the rate:"))
time=int(input("Enter the time in years:"))

m_r=rate/(12*100)
t_m=time*12
p_m=principal/t_m

total=0
sum=0
t_emi=0

#Emi cal
for i in range(0,t_m):
    EMI=(principal*m_r*((1+m_r)**t_m))/((1+m_r)**t_m)-1
    principal-=p_m
    total=p_m+EMI
    print(f"EMI for {i+1} Month : {total}")
    sum+=float(total)
    t_emi+=float(EMI)
print("Total Amount :",sum)      
print("Total Interest :",t_emi)