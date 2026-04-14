"""Mind Studio EdTech - Backend API Tests"""
import pytest
import requests
import os
import time

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")

@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s

# ── Health ────────────────────────────────────────────────────────────────────
class TestHealth:
    def test_root(self, session):
        r = session.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert r.json()["status"] == "running"

# ── Auth ──────────────────────────────────────────────────────────────────────
class TestAuth:
    def test_register_new_user(self, session):
        payload = {"email": "TEST_testuser2@test.com", "password": "Test@1234", "name": "Test User2", "role": "student"}
        r = session.post(f"{BASE_URL}/api/auth/register", json=payload)
        # May already exist - 200 or 400 are acceptable
        assert r.status_code in [200, 400]
        if r.status_code == 200:
            data = r.json()
            assert data["email"] == "test_testuser2@test.com"
            assert data["role"] == "student"

    def test_login_admin(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login", json={"email": "admin@createmind.com", "password": "Admin@123"})
        assert r.status_code == 200
        data = r.json()
        assert "user_id" in data
        assert data["role"] == "admin"

    def test_login_invalid_credentials(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login", json={"email": "wrong@test.com", "password": "wrong"})
        assert r.status_code == 401

    def test_login_student(self, session):
        # Register first
        session.post(f"{BASE_URL}/api/auth/register", json={"email": "student@test.com", "password": "Test@1234", "name": "Test Student", "role": "student"})
        r = session.post(f"{BASE_URL}/api/auth/login", json={"email": "student@test.com", "password": "Test@1234"})
        assert r.status_code == 200
        data = r.json()
        assert "user_id" in data

# ── Products ──────────────────────────────────────────────────────────────────
class TestProducts:
    def test_get_all_products(self, session):
        r = session.get(f"{BASE_URL}/api/products")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 6

    def test_get_product_by_id(self, session):
        r = session.get(f"{BASE_URL}/api/products/prod_001")
        assert r.status_code == 200
        data = r.json()
        assert data["id"] == "prod_001"
        assert data["title"] == "Drone Creator Kit"

    def test_filter_by_category(self, session):
        r = session.get(f"{BASE_URL}/api/products?category=Coding")
        assert r.status_code == 200
        data = r.json()
        assert all(p["category"] == "Coding" for p in data)

    def test_search_products(self, session):
        r = session.get(f"{BASE_URL}/api/products?search=drone")
        assert r.status_code == 200
        data = r.json()
        assert len(data) >= 1
        assert any("drone" in p["title"].lower() or "drone" in p["short_description"].lower() for p in data)

    def test_product_not_found(self, session):
        r = session.get(f"{BASE_URL}/api/products/invalid_id")
        assert r.status_code == 404

# ── Orders ────────────────────────────────────────────────────────────────────
class TestOrders:
    def test_create_order_no_coupon(self, session):
        r = session.post(f"{BASE_URL}/api/orders", json={
            "product_id": "prod_001", "quantity": 1,
            "shipping_name": "Test User", "shipping_email": "test@example.com",
            "shipping_phone": "9999999999", "shipping_address": "123 Test St"
        })
        assert r.status_code == 200
        data = r.json()
        assert "order_id" in data
        assert data["discount"] == 0
        assert data["status"] == "confirmed"

    def test_create_order_with_coupon_mindlab10(self, session):
        r = session.post(f"{BASE_URL}/api/orders", json={
            "product_id": "prod_001", "quantity": 1,
            "coupon_code": "MINDLAB10",
            "shipping_name": "Test User", "shipping_email": "test@example.com",
            "shipping_phone": "9999999999", "shipping_address": "123 Test St"
        })
        assert r.status_code == 200
        data = r.json()
        assert data["discount"] > 0
        assert data["discount"] == int(6999 * 0.10)

    def test_create_order_invalid_product(self, session):
        r = session.post(f"{BASE_URL}/api/orders", json={"product_id": "invalid", "quantity": 1})
        assert r.status_code == 404

# ── AI ────────────────────────────────────────────────────────────────────────
class TestAI:
    def test_analytics(self, session):
        r = session.get(f"{BASE_URL}/api/ai/analytics")
        assert r.status_code == 200
        data = r.json()
        assert "performance_trend" in data
        assert "leaderboard" in data

    def test_ai_chat(self, session):
        r = session.post(f"{BASE_URL}/api/ai/chat", json={"message": "What is Python?", "session_id": "test-session-001"}, timeout=30)
        assert r.status_code == 200
        data = r.json()
        assert "response" in data
        assert len(data["response"]) > 10

    def test_ai_quiz(self, session):
        r = session.post(f"{BASE_URL}/api/ai/quiz", json={"topic": "Python", "difficulty": "easy", "num_questions": 3}, timeout=30)
        assert r.status_code == 200
        data = r.json()
        assert "questions" in data
        assert len(data["questions"]) > 0

# ── Contact ───────────────────────────────────────────────────────────────────
class TestContact:
    def test_submit_contact(self, session):
        r = session.post(f"{BASE_URL}/api/contact", json={
            "name": "Test Contact", "email": "test@contact.com",
            "phone": "9876543210", "school": "Test School",
            "message": "Test message for inquiry", "inquiry_type": "general"
        })
        assert r.status_code == 200
        data = r.json()
        assert "id" in data
        assert "Thank you" in data["message"]
