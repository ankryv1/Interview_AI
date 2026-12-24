from langchain_google_genai import GoogleGenerativeAIEmbeddings
from app.config import GOOGLE_API_KEY

embedding_model = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001",
                                               google_api_key=GOOGLE_API_KEY,
                                               output_dimensionality=768
                                               )

