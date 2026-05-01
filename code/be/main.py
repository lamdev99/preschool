from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Any
import os
from supabase import create_client, Client
from dotenv import load_dotenv
from sqlalchemy import create_engine, Column, String, Integer, DateTime, ForeignKey, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
import uuid
from datetime import datetime

load_dotenv()

app = FastAPI(title="KidLearn VN API")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database Setup (Local Postgres vs Supabase)
DATABASE_URL = os.getenv("DATABASE_URL")
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_ANON_KEY")

# Local Postgres Setup
engine = None
SessionLocal = None
Base = declarative_base()

if DATABASE_URL and DATABASE_URL.startswith("postgresql"):
    engine = create_engine(DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    
    class ThemeModel(Base):
        __tablename__ = "themes"
        id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
        slug = Column(String, unique=True, index=True)
        title_vn = Column(String)
        title_en = Column(String)
        thumbnail = Column(Text)

    class ItemModel(Base):
        __tablename__ = "items"
        id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
        theme_id = Column(String, ForeignKey("themes.id"))
        name_vn = Column(String)
        name_en = Column(String)
        image_url = Column(Text)
        audio_vn_url = Column(Text)
        audio_en_url = Column(Text)
        sound_effect_url = Column(Text)

    class GameSessionModel(Base):
        __tablename__ = "gamesessions"
        id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
        user_name = Column(String)
        game_type = Column(String)
        theme_id = Column(String)
        score = Column(Integer)
        duration = Column(Integer)
        created_at = Column(DateTime, default=datetime.utcnow)

def get_db():
    if SessionLocal:
        db = SessionLocal()
        try:
            yield db
        finally:
            db.close()
    else:
        yield None

# Supabase Setup (Safe init)
supabase_client: Optional[Client] = None
if SUPABASE_URL and SUPABASE_KEY and SUPABASE_URL.startswith("http"):
    try:
        supabase_client = create_client(SUPABASE_URL, SUPABASE_KEY)
    except Exception as e:
        print(f"Supabase init error: {e}")

# Pydantic Models
class SessionResult(BaseModel):
    user_name: str
    game_type: str
    theme_id: str
    score: int
    duration: int

@app.get("/")
async def root():
    mode = "Local Postgres" if SessionLocal else "Supabase" if supabase_client else "Not Configured"
    return {"message": f"Welcome to KidLearn VN API (Mode: {mode})"}

@app.get("/api/themes")
async def get_themes(db: Any = Depends(get_db)):
    if db:
        return db.query(ThemeModel).all()
    if not supabase_client:
        raise HTTPException(status_code=500, detail="No database configured")
    response = supabase_client.table("Themes").select("*").execute()
    return response.data

@app.get("/api/items")
async def get_items(theme_id: str, db: Any = Depends(get_db)):
    if db:
        return db.query(ItemModel).filter(ItemModel.theme_id == theme_id).all()
    if not supabase_client:
        raise HTTPException(status_code=500, detail="No database configured")
    response = supabase_client.table("Items").select("*").eq("theme_id", theme_id).execute()
    return response.data

@app.post("/api/sessions")
async def save_session(result: SessionResult, db: Any = Depends(get_db)):
    if db:
        new_session = GameSessionModel(**result.dict())
        db.add(new_session)
        db.commit()
        db.refresh(new_session)
        return new_session
    if not supabase_client:
        raise HTTPException(status_code=500, detail="No database configured")
    response = supabase_client.table("GameSessions").insert(result.dict()).execute()
    return response.data

@app.get("/api/sessions")
async def get_sessions(db: Any = Depends(get_db)):
    if db:
        return db.query(GameSessionModel).order_by(GameSessionModel.created_at.desc()).all()
    if not supabase_client:
        raise HTTPException(status_code=500, detail="No database configured")
    response = supabase_client.table("GameSessions").select("*").order("created_at", desc=True).execute()
    return response.data

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
