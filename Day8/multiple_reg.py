import numpy as np
import pandas as pd
from sklearn.preprocessing import OneHotEncoder
df=pd.read_csv("Day8/startup.csv")

print("Original:",df)
df.info()

ohe=OneHotEncoder(sparse_output=True)
encoded_data=ohe.fit_transform(df[['State']])
columns=ohe.get_feature_names_out()
print(encoded_data)
print(columns)

data=pd.DataFrame(data=encoded_data,columns=columns)
pd.concat([df,data],axis=1)
df.drop(columns=['State'],inplace=True)
print(df.columns)