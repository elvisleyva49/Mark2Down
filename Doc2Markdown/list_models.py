import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
print(f"Key starts with: {api_key[:10]}..." if api_key else "No key found")

genai.configure(api_key=api_key)

try:
    print("Listing models...")
    for m in genai.list_models():
        print(f"Model: {m.name}, Supported methods: {m.supported_generation_methods}")
except Exception as e:
    print(f"Error listing models: {e}")
