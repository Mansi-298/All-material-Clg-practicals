import os

# Define the directory structure
directories = [
    'data',
    'models',
    'templates',
    'static/css',
    'static/js'
]

# Define the files to create
files = [
    'data/rainfall_in_india_1901-2015.csv',
    'rainfall_prediction.py',
    'app.py',
    'templates/index.html',
    'static/css/style.css',
    'static/js/script.js',
    'requirements.txt',
    'README.md'
]

# Create base directory
os.makedirs('rainfall-prediction-india', exist_ok=True)
os.chdir('rainfall-prediction-india')

# Create directories
for directory in directories:
    os.makedirs(directory, exist_ok=True)

# Create empty files
for file in files:
    with open(file, 'w') as f:
        pass

print("Project structure created successfully!")