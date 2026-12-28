import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
names=["Raj","Sanavi","Mitali","Rajveer","Ajay"]
gender=["Male","Female","Female","Male","Male"]

df=pd.DataFrame({
    "Names":names,
    "Gender":gender
})
print(df)
countplot=sns.countplot(x="Gender",data=df)
plt.title("Gender Count")
plt.xlabel("Gender")
plt.ylabel("Count")
plt.show()