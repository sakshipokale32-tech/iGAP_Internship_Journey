import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score

df = pd.read_csv("sample.csv")

print("Dataset:")
print(df)
df.info()

plt.scatter(df["YearsExperience"], df["Salary"])
plt.xlabel("Years Experience")
plt.ylabel("Salary")
plt.title("Experience vs Salary")
plt.show()

X = df[["YearsExperience"]]
y = df["Salary"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

reg = LinearRegression()

reg.fit(X_train, y_train)

print("Intercept:", reg.intercept_)
print("Coefficient:", reg.coef_)

result = reg.predict(pd.DataFrame(
    {"YearsExperience": [2]}
))
print("Salary for 2 years experience:", result[0])

ypred = reg.predict(X_test)

print("Actual Salary:")
print(y_test.values)

print("Predicted Salary:")
print(ypred)

score = r2_score(y_test, ypred)

print("R2 Score:", score)
print("Accuracy:", score * 100, "%")

plt.scatter(X_train, y_train, label="Training Data")

X_line = X_train.sort_values(by="YearsExperience")
y_line = reg.predict(X_line)

plt.plot(X_line, y_line, color="red", label="Regression Line")

plt.xlabel("Years Experience")
plt.ylabel("Salary")
plt.title("Linear Regression - Training Data")
plt.legend()
plt.show()

plt.scatter(X_test, y_test, label="Actual Salary")
plt.scatter(X_test, ypred, color="red", label="Predicted Salary")

plt.xlabel("Years Experience")
plt.ylabel("Salary")
plt.title("Actual vs Predicted Salary")
plt.legend()
plt.show()