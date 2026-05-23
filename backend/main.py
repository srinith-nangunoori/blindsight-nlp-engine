from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from redactor import process_document

app = FastAPI()

# Security: Allow our React frontend to talk to us
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define the exact format we expect from React
class DocumentRequest(BaseModel):
    raw_text: str

@app.get("/")
def home():
    return {"message": "BlindSight NLP API is running."}

# The main endpoint
@app.post("/api/redact")
def redact_endpoint(request: DocumentRequest):
    # Pass the incoming text to our AI brain
    result = process_document(request.raw_text)
    
    # Return the safe text and the stats back to React
    return result