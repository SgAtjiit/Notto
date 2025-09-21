import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
import joblib

# Step 1: Load cleaned dataset
df = pd.read_csv("data/cleaned_house.csv")
df2 = pd.read_csv("data/houses.csv")
facing_le = LabelEncoder()
address_le = LabelEncoder()
age_le = LabelEncoder()
facing_le.fit(df2["facing"].astype(str))
address_le.fit(df2["address"].astype(str))
age_le.fit(df2["agePossession"].astype(str))
X = df.drop("price_num", axis=1)  
y = df["price_num"]              

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
joblib.dump(model, "model/model.pkl")
joblib.dump(facing_le, "model/facing_encoder.pkl")
joblib.dump(address_le, "model/address_encoder.pkl")
joblib.dump(age_le, "model/age_encoder.pkl")
print("✅ Model trained and saved at model/model.pkl")
score = model.score(X_test, y_test)
print(f"R^2 Score on Test Set: {score:.3f}")
