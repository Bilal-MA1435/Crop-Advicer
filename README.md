# 🌱 Climate-Adaptive Crop Advisor

A full-stack AI-powered application to help farmers decide the best crops for their land, considering soil, season, weather, and market prices.

---

## 🚀 Features
- Farmer-friendly **React + Tailwind** frontend (with emojis & clean UI)
- FastAPI backend with AI/ML placeholder (ready for integration)
- SHAP explainability (why crops are recommended)
- Text-to-Speech advice 🎙️

---

## 🛠️ Setup Instructions

### Backend
```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 📌 Project Structure
```
crop_advisor_fullstack/
│── backend/        # FastAPI backend
│── frontend/       # React + Tailwind frontend
│── README.md       # Setup guide
```

---

## 🎯 Demo Flow
1. Farmer enters **district, soil type, season**
2. Backend suggests crops (ML/AI ready)
3. SHAP chart shows reasoning 📉
4. Farmers hear advice in their own language 🎙️
