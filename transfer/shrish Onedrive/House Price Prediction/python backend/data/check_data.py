import pandas as pd

df = pd.read_csv("data/houses.csv")

print("Valid facing values:", df["facing"].dropna().unique())
print("Valid agePossession values:", df["agePossession"].dropna().unique())
print("Valid address values:", df["address"].dropna().unique())