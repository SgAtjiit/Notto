import pandas as pd
from sklearn.preprocessing import LabelEncoder
df = pd.read_csv("data/houses.csv")
def convert_rate(x):
    if isinstance(x, str):
        c = ""
        for i in x:
            if i>='0' and i<='9':
                c+=i
        return float(c) if c else None

def convert_price(x):
    if isinstance(x, str):
        x  = x.strip()
        if x.endswith("Crore"):
            return float(x.replace("Crore", "").strip()) * 10000000
        elif x.endswith("Lac"):
            return float(x.replace("Lac", "").strip()) * 100000
        elif x.endswith("K"):
            return float(x.replace("K", "").strip()) * 1000
        else:
            return None
    return None
def extractOnlyNo(x):
    if isinstance(x, str):
        c = ""
        for i in x:
            if i>='0' and i<='9':
                c+=i
        return int(c) if c else None
df["price_num"] = df["price"].apply(convert_price)
df["rate_num"] = df["rate"].apply(convert_rate)

df["area_num"] = df["area"].str.extract(r"(\d+)").astype(float)
# print(df[["price", "price_num", "area", "area_num","rate","rate_num"]].tail())

df["bedRoom_num"] = df["bedRoom"].apply(extractOnlyNo).astype("Int64")
df["bathroom_num"] = df["bathroom"].apply(extractOnlyNo).astype("Int64")
df["balcony_num"] = df["balcony"].apply(extractOnlyNo).astype("Int64")
# print(df[["bedRoom", "bedRoom_num", "bathroom", "bathroom_num", "balcony", "balcony_num"]].head())

df["facing_encoded"] = LabelEncoder().fit_transform(df["facing"].astype(str))
df["age_encoded"] = LabelEncoder().fit_transform(df["agePossession"].astype(str))
df["address_encoded"] = LabelEncoder().fit_transform(df["address"].astype(str))
# print(df[["facing", "facing_encoded", "agePossession", "age_encoded", "address", "address_encoded"]].tail())
final_df = df[[
    "price_num",     
    "area_num",
    "bedRoom_num",
    "bathroom_num",
    "balcony_num",
    "facing_encoded",
    "age_encoded",
    "address_encoded"
]]

final_df = final_df.dropna(subset=["price_num", "area_num"])
final_df.to_csv("data/cleaned_house.csv", index=False)

print("Cleaned dataset saved at data/cleaned_house.csv")
print(final_df.head())
