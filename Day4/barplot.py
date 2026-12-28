import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

x = [1,2,3,4,5,6,7,8]
y = [230,450,150,300,200,500,630,170]

df = pd.DataFrame({
    "Days": x,
    "Profit": y
})

df["Days"] = df["Days"].astype(str)

plot = sns.barplot(
    x="Days",
    y="Profit",
    data=df,
    hue="Days",
    palette="Reds_d",
    legend=False
)

# Display values above every bar
for container in plot.containers:
    plot.bar_label(
        container,
        fmt='%d',
        padding=3,
        fontsize=9,
        color='black'
    )

plot.set_title("Compare Day vs Profit")
plot.set_xlabel("Days")
plot.set_ylabel("Profit")

plt.tight_layout()
plt.show()