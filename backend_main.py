from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow frontend (Vite) to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FarmerInput(BaseModel):
    district: str
    season: str
    soil: str

@app.post("/recommend")
async def recommend(data: FarmerInput):
    # Mocked response (replace with ML logic)
    return {
        "recommendations": ["Maize", "Ragi", "Groundnut"],
        "shap_chart": "static/shap.png",
        "audio_url": "static/advice.mp3"
    }
