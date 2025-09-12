# ai_emission_analysis.py
import pandas as pd
from sklearn.linear_model import LinearRegression
import numpy as np

# Example IoT sensor data (industry emission logs in CO2 tons per day)
data = {
    "day": [1, 2, 3, 4, 5, 6, 7],
    "emission_tons": [100, 105, 110, 120, 115, 130, 125]  # Example values
}

df = pd.DataFrame(data)

# Train a simple model to predict future emissions
X = df[["day"]]
y = df["emission_tons"]

model = LinearRegression()
model.fit(X, y)

# Predict emission for day 8
future_day = np.array([[8]])
predicted_emission = model.predict(future_day)[0]

print(f"Predicted Emission for Day 8: {predicted_emission:.2f} tons")

# Convert emissions to carbon credits
# Example: 1 credit = 10 tons CO2 saved
credits_needed = predicted_emission / 10
print(f"Credits Required: {credits_needed:.2f}")
