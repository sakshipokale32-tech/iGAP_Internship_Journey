import pandas as pd
import sklearn as sk
import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.model_selection  import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.preprocessing import OneHotEncoder
from sklearn.preprocessing import StandardScaler
from sklearn.preprocessing import MinMaxScaler

df=pd.read_csv("Data.csv")
print("Original Data:\n",df)

si=SimpleImputer(
    strategy="mean",
    fill_value=np.nan
)
df[['Age','Salary']]=si.fit_transform(df[['Age','Salary']])

si1=SimpleImputer(
    strategy="most_frequent",
    fill_value=np.nan
)
df[['Country']]=si1.fit_transform(df[['Country']])
df.info()
print("Data after cleaning:\n ",df)

#Encoding Character data
lbl=LabelEncoder() # it help to decide priority
df['Purchased']=lbl.fit_transform(df[['Purchased']])

ohe=OneHotEncoder(sparse_output=False)
encode_data=ohe.fit_transform(df[['Country']])
column=ohe.get_feature_names_out(['Country'])
print(encode_data)
print(column)
encode_df=pd.DataFrame(columns=column,data=encode_data)
print(encode_df)
df.drop(columns=['Country'],inplace=True)
clean_data=pd.concat([df,encode_df],axis=1)
print(clean_data)

X = df.drop(columns=['Purchased'])
y = df['Purchased']
sc=StandardScaler()
standard=sc.fit_transform(df[['Age','Salary']])
standard_inverse=sc.inverse_transform(standard)
print(standard)
print(standard_inverse)

sc=MinMaxScaler()
minmax=sc.fit_transform(df[['Age','Salary']])
minmax_inverse=sc.inverse_transform(minmax)
print(minmax)
print(minmax_inverse)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)
print(X_train)
print(X_test)
print(y_train)
print(y_test)