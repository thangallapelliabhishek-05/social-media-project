from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://192.168.1.20:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Backend Running"}

@app.post("/register")
def register(data: dict):
    return {
        "message": "Registration Successful",
        "data": data
    }

@app.post("/login")
def login(data: dict):
    return {
        "message": "Login Successful",
        "data": data
    }