from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os, logging, bcrypt, jwt, uuid, json, re
from pathlib import Path
from pydantic import BaseModel
from typing import Optional
from datetime import datetime, timezone, timedelta
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT_DIR = Path(__file__).parent
mongo_url = os.environ["MONGO_URL"]
mongo_client = AsyncIOMotorClient(mongo_url)
db = mongo_client[os.environ["DB_NAME"]]

app = FastAPI()
api_router = APIRouter(prefix="/api")
JWT_ALGORITHM = "HS256"
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

# ── Auth Helpers ──────────────────────────────────────────────────────────────
def get_jwt_secret():
    return os.environ["JWT_SECRET"]

def hash_password(pw: str) -> str:
    return bcrypt.hashpw(pw.encode(), bcrypt.gensalt()).decode()

def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode(), hashed.encode())

def create_access_token(uid: str, email: str) -> str:
    return jwt.encode({"sub": uid, "email": email, "exp": datetime.now(timezone.utc) + timedelta(hours=2), "type": "access"}, get_jwt_secret(), algorithm=JWT_ALGORITHM)

def create_refresh_token(uid: str) -> str:
    return jwt.encode({"sub": uid, "exp": datetime.now(timezone.utc) + timedelta(days=7), "type": "refresh"}, get_jwt_secret(), algorithm=JWT_ALGORITHM)

async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        h = request.headers.get("Authorization", "")
        if h.startswith("Bearer "): token = h[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"user_id": payload["sub"]})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user.pop("_id", None)
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# ── Pydantic Models ───────────────────────────────────────────────────────────
class RegisterInput(BaseModel):
    email: str; password: str; name: str; role: str = "student"

class LoginInput(BaseModel):
    email: str; password: str

class ChatInput(BaseModel):
    message: str; session_id: str

class QuizInput(BaseModel):
    topic: str; difficulty: str = "medium"; num_questions: int = 5

class OrderInput(BaseModel):
    product_id: str; quantity: int = 1; coupon_code: Optional[str] = None
    shipping_name: Optional[str] = None; shipping_email: Optional[str] = None
    shipping_phone: Optional[str] = None; shipping_address: Optional[str] = None

class ContactInput(BaseModel):
    name: str; email: str; phone: str; school: str; message: str; inquiry_type: str = "general"

# ── Products Data ─────────────────────────────────────────────────────────────
PRODUCTS = [
    {"id": "prod_001", "title": "Drone Creator Kit", "short_description": "Build and program your own drone with hands-on STEM learning.", "description": "The Drone Creator Kit is a comprehensive hands-on STEM kit designed for students aged 12+. Build a fully functional drone from scratch, learn aerodynamics, electronics, and programming. Includes all components, step-by-step guide, and online platform access.", "price": 6999, "category": "Robotics", "rating": 4.8, "reviews_count": 128, "stock": 45, "image": "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80", "gallery": ["https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80", "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&q=80", "https://images.unsplash.com/photo-1508614999368-9260051292e5?w=600&q=80"], "features": ["Pre-programmed flight controller", "HD camera module", "Mobile app control", "Crash protection frame", "Video tutorials included"], "learning_outcomes": ["Understand aerodynamics", "Basic electronics principles", "Python/Scratch programming", "Real-world engineering skills"], "age_group": "12+ years", "kit_contents": ["Drone frame", "4x brushless motors", "Flight controller", "HD camera", "Remote control", "3.7V LiPo battery + charger", "User manual"], "badge": "Best Seller", "reviews": [{"name": "Priya M.", "rating": 5, "comment": "My son absolutely loves it! The instructions are very clear and he built the drone in one weekend."}, {"name": "Rajan S.", "rating": 5, "comment": "Excellent quality kit. My students at school used it for science fair and won first place!"}]},
    {"id": "prod_002", "title": "CodeSpark Prodigy Kit", "short_description": "Advanced coding kit for aspiring young programmers.", "description": "CodeSpark Prodigy Kit takes coding skills to the next level with Raspberry Pi, sensors, and real-world project guides for motivated students.", "price": 4999, "category": "Coding", "rating": 4.7, "reviews_count": 95, "stock": 60, "image": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80", "gallery": ["https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80", "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80"], "features": ["Raspberry Pi 4 included", "10+ project guides", "Python & Scratch", "Online community access", "Certificate on completion"], "learning_outcomes": ["Python programming basics to advanced", "IoT fundamentals", "Problem-solving skills", "Real project building"], "age_group": "14+ years", "kit_contents": ["Raspberry Pi 4 (2GB)", "Breadboard & jumper wires", "LED array", "Temperature sensor", "LCD display", "Power supply"], "badge": "Popular", "reviews": [{"name": "Ankit K.", "rating": 5, "comment": "Great kit! The projects are well-designed and the online platform is excellent."}, {"name": "Sunita R.", "rating": 4, "comment": "My daughter learned Python in just a month using this kit."}]},
    {"id": "prod_003", "title": "CodeSpark Innovator Kit", "short_description": "Create innovative tech projects with this all-in-one kit.", "description": "Empower students to build innovative tech projects combining hardware and software. Perfect for school science fairs and competitions.", "price": 4999, "category": "Coding", "rating": 4.6, "reviews_count": 72, "stock": 38, "image": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80", "gallery": ["https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80", "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80"], "features": ["Arduino Mega board", "Bluetooth module", "Motor driver", "20+ experiments", "Video tutorials"], "learning_outcomes": ["Arduino programming", "Electronics & circuits", "Robotics basics", "Creative problem solving"], "age_group": "13+ years", "kit_contents": ["Arduino Mega", "Bluetooth HC-05", "Motor driver L298N", "Servo motors (4)", "Ultrasonic sensor", "Resistors & capacitors kit"], "badge": "New", "reviews": [{"name": "Varun T.", "rating": 5, "comment": "Amazing kit for building creative projects. The Arduino projects are super fun!"}, {"name": "Meera P.", "rating": 4, "comment": "Used this for our school robotics club. Students love it!"}]},
    {"id": "prod_004", "title": "SnapBot Creator Kit", "short_description": "Build your own AI-powered chatbot and automation bot.", "description": "Introduces students to AI and automation. Build chatbots, automate tasks, and learn machine learning basics through engaging hands-on projects.", "price": 7999, "category": "AI & ML", "rating": 4.9, "reviews_count": 154, "stock": 25, "image": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80", "gallery": ["https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80", "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80"], "features": ["AI voice recognition", "Camera module", "Pre-built ML models", "Python AI libraries", "Cloud connectivity"], "learning_outcomes": ["Machine learning basics", "Natural language processing", "Computer vision intro", "AI ethics & applications"], "age_group": "15+ years", "kit_contents": ["NVIDIA Jetson Nano", "Camera module", "Microphone array", "Speaker", "3D-printed chassis", "Power bank"], "badge": "Premium", "reviews": [{"name": "Arjun S.", "rating": 5, "comment": "This is incredible! My son built a face-recognition door lock in just 2 weeks."}, {"name": "Kavya N.", "rating": 5, "comment": "The best AI learning kit available in India. Highly recommended!"}]},
    {"id": "prod_005", "title": "CodeSpark Explorer Kit", "short_description": "Perfect starter kit for young coding explorers.", "description": "Ideal introduction to coding and electronics for young learners. Block-based programming and fun projects make learning intuitive and engaging.", "price": 4999, "category": "Coding", "rating": 4.5, "reviews_count": 88, "stock": 75, "image": "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&q=80", "gallery": ["https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&q=80", "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80"], "features": ["Scratch-based programming", "Colorful LED projects", "Music maker module", "Game controller", "Parent guide included"], "learning_outcomes": ["Logical thinking development", "Block-based coding", "Creative expression through tech", "Introduction to electronics"], "age_group": "8-14 years", "kit_contents": ["Micro:bit board", "LED strip", "Buzzer module", "Button sensors", "OLED display", "USB cable"], "badge": "Starter", "reviews": [{"name": "Deepa K.", "rating": 5, "comment": "Perfect for my 9-year-old! She loves the LED projects and learned coding so fast."}, {"name": "Ramesh B.", "rating": 4, "comment": "Good starter kit. The Scratch programming is very intuitive for kids."}]},
    {"id": "prod_006", "title": "E-Library Starter Plan", "short_description": "Access thousands of STEM books, videos & courses online.", "description": "Curated digital library with thousands of STEM books, video lectures, coding tutorials, and interactive courses for schools and individual students.", "price": 10, "category": "Digital", "rating": 4.4, "reviews_count": 210, "stock": 999, "image": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80", "gallery": ["https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"], "features": ["5,000+ STEM books", "500+ video courses", "AI-powered recommendations", "Offline reading mode", "Progress tracking dashboard"], "learning_outcomes": ["Self-paced personalized learning", "Broad STEM foundation", "Research & analytical skills", "Digital literacy"], "age_group": "All ages", "kit_contents": ["1 month full access", "Unlimited device logins", "Download up to 50 books", "AI study assistant access", "Progress report"], "badge": "Value", "reviews": [{"name": "Ananya R.", "rating": 5, "comment": "The AI recommendations are spot on! Found so many great books I would never have discovered."}, {"name": "Sriram V.", "rating": 4, "comment": "Great value for money. The video courses are very high quality."}]}
]

# ── Auth Endpoints ────────────────────────────────────────────────────────────
@api_router.post("/auth/register")
async def register(inp: RegisterInput, response: Response):
    email = inp.email.lower().strip()
    if await db.users.find_one({"email": email}):
        raise HTTPException(400, "Email already registered")
    uid = str(uuid.uuid4())
    await db.users.insert_one({"user_id": uid, "email": email, "password_hash": hash_password(inp.password), "name": inp.name, "role": inp.role, "created_at": datetime.now(timezone.utc).isoformat()})
    at, rt = create_access_token(uid, email), create_refresh_token(uid)
    response.set_cookie("access_token", at, httponly=True, secure=False, samesite="lax", max_age=7200, path="/")
    response.set_cookie("refresh_token", rt, httponly=True, secure=False, samesite="lax", max_age=604800, path="/")
    return {"user_id": uid, "email": email, "name": inp.name, "role": inp.role}

@api_router.post("/auth/login")
async def login(inp: LoginInput, response: Response, request: Request):
    email = inp.email.lower().strip()
    identifier = f"{request.client.host}:{email}"
    attempts = await db.login_attempts.find_one({"identifier": identifier})
    if attempts and attempts.get("count", 0) >= 5:
        lockout = datetime.fromisoformat(attempts["last_attempt"]).replace(tzinfo=timezone.utc) + timedelta(minutes=15)
        if datetime.now(timezone.utc) < lockout:
            raise HTTPException(429, "Too many attempts. Try again in 15 minutes.")
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(inp.password, user["password_hash"]):
        await db.login_attempts.update_one({"identifier": identifier}, {"$inc": {"count": 1}, "$set": {"last_attempt": datetime.now(timezone.utc).isoformat()}}, upsert=True)
        raise HTTPException(401, "Invalid email or password")
    await db.login_attempts.delete_one({"identifier": identifier})
    uid = user["user_id"]
    at, rt = create_access_token(uid, email), create_refresh_token(uid)
    response.set_cookie("access_token", at, httponly=True, secure=False, samesite="lax", max_age=7200, path="/")
    response.set_cookie("refresh_token", rt, httponly=True, secure=False, samesite="lax", max_age=604800, path="/")
    return {"user_id": uid, "email": user["email"], "name": user.get("name", ""), "role": user.get("role", "student")}

@api_router.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token")
    response.delete_cookie("refresh_token")
    return {"message": "Logged out successfully"}

@api_router.get("/auth/me")
async def me(request: Request):
    return await get_current_user(request)

# ── Products ──────────────────────────────────────────────────────────────────
@api_router.get("/products")
async def get_products(category: Optional[str] = None, search: Optional[str] = None):
    prods = PRODUCTS.copy()
    if category and category != "All":
        prods = [p for p in prods if p["category"] == category]
    if search:
        s = search.lower()
        prods = [p for p in prods if s in p["title"].lower() or s in p["short_description"].lower()]
    return prods

@api_router.get("/products/{product_id}")
async def get_product(product_id: str):
    p = next((x for x in PRODUCTS if x["id"] == product_id), None)
    if not p: raise HTTPException(404, "Product not found")
    return p

# ── Orders ────────────────────────────────────────────────────────────────────
@api_router.post("/orders")
async def create_order(inp: OrderInput):
    p = next((x for x in PRODUCTS if x["id"] == inp.product_id), None)
    if not p: raise HTTPException(404, "Product not found")
    base = p["price"] * inp.quantity
    gst = int(base * 0.18)
    shipping = 0 if base >= 500 else 99
    discount = int(base * 0.10) if inp.coupon_code and inp.coupon_code.upper() == "MINDLAB10" else 0
    total = base + gst + shipping - discount
    doc = {"order_id": str(uuid.uuid4()), "product_id": inp.product_id, "product_title": p["title"], "product_image": p["image"], "quantity": inp.quantity, "base_price": base, "gst_amount": gst, "shipping": shipping, "discount": discount, "total": total, "coupon_code": inp.coupon_code, "shipping_name": inp.shipping_name, "shipping_email": inp.shipping_email, "shipping_phone": inp.shipping_phone, "shipping_address": inp.shipping_address, "status": "confirmed", "created_at": datetime.now(timezone.utc).isoformat()}
    await db.orders.insert_one(doc)
    doc.pop("_id", None)
    return doc

# ── AI Chat ───────────────────────────────────────────────────────────────────
@api_router.post("/ai/chat")
async def ai_chat(inp: ChatInput):
    try:
        key = os.environ.get("EMERGENT_LLM_KEY", "")
        chat = LlmChat(api_key=key, session_id=inp.session_id, system_message="You are an AI Study Assistant for Create Mind Studio EdTech platform. Help students with STEM topics, coding, robotics, AI, and learning. Be encouraging, clear, and student-friendly. Keep responses concise but thorough.").with_model("openai", "gpt-4.1-mini")
        reply = await chat.send_message(UserMessage(text=inp.message))
        return {"response": reply, "session_id": inp.session_id}
    except Exception as e:
        raise HTTPException(500, f"AI error: {str(e)}")

# ── AI Quiz ───────────────────────────────────────────────────────────────────
@api_router.post("/ai/quiz")
async def ai_quiz(inp: QuizInput):
    try:
        key = os.environ.get("EMERGENT_LLM_KEY", "")
        system_msg = 'Generate quiz questions in JSON only. Format: {"questions": [{"id": 1, "question": "...", "options": ["A. ...", "B. ...", "C. ...", "D. ..."], "correct": "A", "explanation": "..."}]}. Return ONLY valid JSON, no markdown.'
        chat = LlmChat(api_key=key, session_id=f"quiz_{uuid.uuid4()}", system_message=system_msg).with_model("openai", "gpt-4.1-mini")
        resp = await chat.send_message(UserMessage(text=f"Generate exactly {inp.num_questions} MCQ questions on '{inp.topic}' at {inp.difficulty} difficulty for students."))
        try:
            clean = re.sub(r"```json\s*|\s*```", "", resp).strip()
            return json.loads(clean)
        except:
            return {"questions": [], "raw": resp}
    except Exception as e:
        raise HTTPException(500, f"AI error: {str(e)}")

# ── Analytics ─────────────────────────────────────────────────────────────────
@api_router.get("/ai/analytics")
async def ai_analytics():
    return {
        "performance_trend": [{"week": "Wk 1", "score": 65}, {"week": "Wk 2", "score": 72}, {"week": "Wk 3", "score": 68}, {"week": "Wk 4", "score": 78}, {"week": "Wk 5", "score": 82}, {"week": "Wk 6", "score": 85}],
        "subject_scores": [{"subject": "Math", "score": 82, "avg": 68}, {"subject": "Science", "score": 76, "avg": 71}, {"subject": "Coding", "score": 91, "avg": 65}, {"subject": "Physics", "score": 69, "avg": 72}, {"subject": "English", "score": 88, "avg": 74}],
        "leaderboard": [{"rank": 1, "name": "Arjun Sharma", "score": 980, "badge": "Gold"}, {"rank": 2, "name": "Priya Patel", "score": 965, "badge": "Gold"}, {"rank": 3, "name": "Rahul Kumar", "score": 948, "badge": "Silver"}, {"rank": 4, "name": "Anita Singh", "score": 932, "badge": "Silver"}, {"rank": 5, "name": "Vikram Nair", "score": 918, "badge": "Bronze"}],
        "recommendations": ["Focus on Physics — your scores are 3% below class average", "You've improved 20% in Coding this month — keep it up!", "Try the SnapBot Creator Kit to apply your AI knowledge", "Recommended: 'Python for Beginners' course in E-Library", "Join the upcoming Math Challenge to boost your leaderboard rank"],
        "weak_topics": ["Newton's Laws of Motion", "Trigonometric Functions", "Database Normalization"],
        "strong_topics": ["Python Loops & Functions", "HTML/CSS Layouts", "English Grammar & Composition"]
    }

# ── Contact ───────────────────────────────────────────────────────────────────
@api_router.post("/contact")
async def submit_contact(inp: ContactInput):
    doc = {"id": str(uuid.uuid4()), "name": inp.name, "email": inp.email, "phone": inp.phone, "school": inp.school, "message": inp.message, "inquiry_type": inp.inquiry_type, "created_at": datetime.now(timezone.utc).isoformat()}
    await db.contacts.insert_one(doc)
    return {"message": "Thank you! We'll contact you within 24 hours.", "id": doc["id"]}

@api_router.get("/")
async def root():
    return {"message": "Create Mind Studio API", "status": "running"}

# ── App Setup ─────────────────────────────────────────────────────────────────
app.include_router(api_router)
app.add_middleware(CORSMiddleware, allow_credentials=True, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.on_event("startup")
async def startup_event():
    await db.users.create_index("email", unique=True)
    await db.users.create_index("user_id")
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@createmind.com")
    admin_password = os.environ.get("ADMIN_PASSWORD", "Admin@123")
    existing = await db.users.find_one({"email": admin_email})
    if not existing:
        await db.users.insert_one({"user_id": str(uuid.uuid4()), "email": admin_email, "password_hash": hash_password(admin_password), "name": "Admin", "role": "admin", "created_at": datetime.now(timezone.utc).isoformat()})
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
    logger.info("Startup OK. Admin: %s", admin_email)

@app.on_event("shutdown")
async def shutdown_db_client():
    mongo_client.close()
