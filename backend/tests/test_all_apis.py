"""Backend API tests for Mind Studio EdTech"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# --- Auth Tests ---
class TestAuth:
    def test_register_student(self):
        """Register a new student (or allow duplicate for idempotency)"""
        r = requests.post(f"{BASE_URL}/api/auth/register", json={
            "email": "student@test.com",
            "password": "Test@1234",
            "name": "Test Student",
            "role": "student"
        })
        assert r.status_code in [200, 201, 400], f"Unexpected: {r.status_code} {r.text}"
        print(f"Register response: {r.status_code} {r.text[:200]}")

    def test_login_student(self):
        r = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": "student@test.com",
            "password": "Test@1234"
        })
        assert r.status_code == 200, f"Login failed: {r.status_code} {r.text}"
        data = r.json()
        # Login returns flat user fields
        assert "email" in data or "user" in data
        email = data.get("email") or data.get("user", {}).get("email")
        assert email == "student@test.com"
        print(f"Student login OK: {data}")

    def test_login_admin(self):
        r = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": "admin@createmind.com",
            "password": "Admin@123"
        })
        assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
        data = r.json()
        role = data.get("role") or data.get("user", {}).get("role")
        assert role == "admin"
        print(f"Admin login OK")

    def test_login_invalid(self):
        r = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": "wrong@wrong.com",
            "password": "wrongpass"
        })
        assert r.status_code in [401, 403, 400], f"Expected error: {r.status_code}"

    def test_me_endpoint(self):
        """Login and check /auth/me via cookies"""
        s = requests.Session()
        s.post(f"{BASE_URL}/api/auth/login", json={
            "email": "student@test.com",
            "password": "Test@1234"
        })
        r = s.get(f"{BASE_URL}/api/auth/me")
        assert r.status_code == 200, f"Me failed: {r.status_code} {r.text}"
        data = r.json()
        assert "email" in data
        print(f"Me: {data}")

    def test_logout(self):
        s = requests.Session()
        s.post(f"{BASE_URL}/api/auth/login", json={
            "email": "student@test.com",
            "password": "Test@1234"
        })
        r = s.post(f"{BASE_URL}/api/auth/logout")
        assert r.status_code == 200


# --- Products Tests ---
class TestProducts:
    def test_get_all_products(self):
        r = requests.get(f"{BASE_URL}/api/products")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) > 0
        print(f"Products count: {len(data)}")

    def test_get_product_by_id(self):
        r = requests.get(f"{BASE_URL}/api/products/prod_001")
        assert r.status_code == 200
        data = r.json()
        assert "title" in data or "name" in data
        print(f"Product: {data.get('title') or data.get('name')}")

    def test_filter_by_category(self):
        r = requests.get(f"{BASE_URL}/api/products?category=course")
        assert r.status_code == 200

    def test_search_products(self):
        r = requests.get(f"{BASE_URL}/api/products?search=mind")
        assert r.status_code == 200


# --- Orders Tests ---
class TestOrders:
    def test_create_order(self):
        r = requests.post(f"{BASE_URL}/api/orders", json={
            "product_id": "prod_001",
            "customer_name": "Test Student",
            "customer_email": "student@test.com",
            "customer_phone": "9876543210",
            "coupon_code": "MINDLAB10"
        })
        assert r.status_code in [200, 201], f"Order failed: {r.status_code} {r.text}"
        data = r.json()
        print(f"Order response: {data}")

    def test_create_order_no_coupon(self):
        r = requests.post(f"{BASE_URL}/api/orders", json={
            "product_id": "prod_001",
            "customer_name": "Test Student",
            "customer_email": "student@test.com",
            "customer_phone": "9876543210"
        })
        assert r.status_code in [200, 201], f"Order failed: {r.status_code} {r.text}"


# --- AI Tests ---
class TestAI:
    def test_ai_chat(self):
        r = requests.post(f"{BASE_URL}/api/ai/chat", json={
            "message": "What is machine learning?",
            "session_id": "test-session-001"
        }, timeout=30)
        assert r.status_code == 200, f"Chat failed: {r.status_code} {r.text}"
        data = r.json()
        assert "response" in data or "message" in data or "reply" in data
        print(f"AI chat keys: {list(data.keys())}")

    def test_ai_quiz(self):
        r = requests.post(f"{BASE_URL}/api/ai/quiz", json={
            "topic": "Python programming",
            "num_questions": 3
        }, timeout=30)
        assert r.status_code == 200, f"Quiz failed: {r.status_code} {r.text}"
        data = r.json()
        print(f"Quiz keys: {list(data.keys())}")

    def test_ai_analytics(self):
        r = requests.get(f"{BASE_URL}/api/ai/analytics")
        assert r.status_code == 200
        data = r.json()
        print(f"Analytics keys: {list(data.keys())}")


# --- Contact Test ---
class TestContact:
    def test_submit_contact(self):
        r = requests.post(f"{BASE_URL}/api/contact", json={
            "name": "Test User",
            "email": "test@example.com",
            "phone": "9876543210",
            "school": "Test School",
            "message": "Hello from test"
        })
        assert r.status_code in [200, 201], f"Contact failed: {r.status_code} {r.text}"
