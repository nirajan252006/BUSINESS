import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
import joblib
import os

def generate_synthetic_data(num_samples=1000):
    np.random.seed(42)
    brands = ['Dell', 'HP', 'Apple', 'Lenovo', 'Asus', 'Acer']
    processors = ['Core i3', 'Core i5', 'Core i7', 'Core i9', 'Ryzen 3', 'Ryzen 5', 'Ryzen 7', 'M1', 'M2']
    
    # Base prices roughly corresponding to CPU/Brand
    base_prices = {
        'Apple': 50000, 'Dell': 30000, 'HP': 28000, 'Lenovo': 29000, 'Asus': 27000, 'Acer': 25000
    }
    
    data = []
    for _ in range(num_samples):
        brand = np.random.choice(brands)
        if brand == 'Apple':
            cpu = np.random.choice(['Core i5', 'Core i7', 'Core i9', 'M1', 'M2'])
        else:
            cpu = np.random.choice([p for p in processors if p not in ['M1', 'M2']])
            
        ram = np.random.choice([4, 8, 16, 32], p=[0.1, 0.4, 0.4, 0.1])
        storage = np.random.choice([128, 256, 512, 1024])
        age_years = np.random.uniform(0.5, 6.0)
        
        # Condition: 1 (Poor) to 5 (Excellent)
        condition = np.random.choice([1, 2, 3, 4, 5], p=[0.05, 0.15, 0.4, 0.3, 0.1])
        
        # Calculate a pseudo-realistic price (in INR)
        price = base_prices.get(brand, 25000)
        
        # CPU premium
        if 'i7' in cpu or 'Ryzen 7' in cpu or 'M1' in cpu: price += 15000
        elif 'i9' in cpu or 'M2' in cpu: price += 30000
        elif 'i5' in cpu or 'Ryzen 5' in cpu: price += 5000
        
        # RAM premium
        price += (ram - 8) * 1000
        
        # Storage premium
        price += (storage - 256) * 10
        
        # Depreciation (approx 15% per year)
        price = price * ((0.85) ** age_years)
        
        # Condition impact
        condition_multiplier = {1: 0.6, 2: 0.75, 3: 0.9, 4: 1.0, 5: 1.1}
        price *= condition_multiplier[condition]
        
        # Add some noise
        price += np.random.normal(0, 2000)
        
        data.append({
            'brand': brand,
            'cpu': cpu,
            'ram_gb': ram,
            'storage_gb': storage,
            'age_years': round(age_years, 1),
            'condition': condition,
            'price_inr': max(5000, round(price, -2)) # Round to nearest 100
        })
        
    return pd.DataFrame(data)

def train_model():
    print("Generating synthetic dataset for Bangalore market...")
    df = generate_synthetic_data(1500)
    
    # Save dataset for reference
    os.makedirs('data', exist_ok=True)
    df.to_csv('data/laptops_bangalore.csv', index=False)
    print("Dataset saved to data/laptops_bangalore.csv")
    
    X = df.drop('price_inr', axis=1)
    y = df['price_inr']
    
    # Preprocessing pipelines
    numeric_features = ['ram_gb', 'storage_gb', 'age_years', 'condition']
    numeric_transformer = Pipeline(steps=[
        ('scaler', StandardScaler())
    ])

    categorical_features = ['brand', 'cpu']
    categorical_transformer = Pipeline(steps=[
        ('onehot', OneHotEncoder(handle_unknown='ignore'))
    ])

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numeric_features),
            ('cat', categorical_transformer, categorical_features)
        ])

    # Append regressor to preprocessing pipeline
    # We assign it directly here
    model = Pipeline(steps=[('preprocessor', preprocessor),
                            ('regressor', RandomForestRegressor(n_estimators=100, random_state=42))])

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training Random Forest Regressor...")
    model.fit(X_train, y_train)
    
    score = model.score(X_test, y_test)
    print(f"Model trained. R^2 Score on test set: {score:.4f}")
    
    # Save the model
    os.makedirs('models', exist_ok=True)
    joblib.dump(model, 'models/price_model.pkl')
    print("Model saved to models/price_model.pkl")

if __name__ == "__main__":
    train_model()
