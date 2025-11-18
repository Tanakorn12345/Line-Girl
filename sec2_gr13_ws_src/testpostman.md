# API Testing Documentation (Postman)

เอกสารนี้รวบรวมตัวอย่างข้อมูลทดสอบ (Test Cases) สำหรับ Web Services ทั้งหมดในโปรเจกต์

---

## 🔐 1. Authentication APIs

### 1.1 Register (สมัครสมาชิก)
**File:** `/app/api/auth/register/route.js`

* **Test Case 1: Register as Customer**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/register`
    * **Body (JSON):**
        ```json
        {
          "username": "new_customer_1",
          "email": "customer1@test.com",
          "password": "password123",
          "phone": "0812345678",
          "role": "customer"
        }
        ```

* **Test Case 2: Register as Shop Owner**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/register`
    * **Body (JSON):**
        ```json
        {
          "username": "new_shop_owner",
          "email": "shop@test.com",
          "password": "password123",
          "phone": "0899998888",
          "role": "shop"
        }
        ```

### 1.2 Customer Login
**File:** `/app/api/auth/customer-login/route.js`

* **Test Case 1: Login Success**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/customer-login`
    * **Body (JSON):**
        ```json
        {
          "username": "test_customer_1",
          "password": "password123"
        }
        ```

* **Test Case 2: Login Failed (Wrong Password)**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/customer-login`
    * **Body (JSON):**
        ```json
        {
          "username": "test_customer_1",
          "password": "wrongpassword"
        }
        ```

### 1.3 Shop Login
**File:** `/app/api/auth/shop-login/route.js`

* **Test Case 1: Login Shop 1**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/shop-login`
    * **Body (JSON):**
        ```json
        {
          "username": "test_shop_1",
          "password": "password123"
        }
        ```

* **Test Case 2: Login Shop 2**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/shop-login`
    * **Body (JSON):**
        ```json
        {
          "username": "test_shop_2",
          "password": "password123"
        }
        ```

### 1.4 Admin Login
**File:** `/app/api/auth/admin-login/route.js`

* **Test Case 1: Login Success**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/admin-login`
    * **Body (JSON):**
        ```json
        {
          "username": "test_admin_1",
          "password": "password123"
        }
        ```

* **Test Case 2: Login as Customer (Access Denied)**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/admin-login`
    * **Body (JSON):**
        ```json
        {
          "username": "test_customer_1",
          "password": "password123"
        }
        ```

### 1.5 Get Current User (Me)
**File:** `/app/api/auth/me/route.js`

* **Test Case 1: Get Profile (Logged In)**
    * *Prerequisite:* Must login first
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/auth/me`

* **Test Case 2: Get Profile (Not Logged In)**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/auth/me`
    * *Expected:* 401 Unauthorized

### 1.6 Logout
**File:** `/app/api/auth/logout/route.js`

* **Test Case 1: Logout**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/logout`

* **Test Case 2: Logout (Repeated)**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/auth/logout`
    * *Expected:* 200 OK (Cookies cleared)

---

## 🛠️ 2. Admin APIs

### 2.1 Get/Create Users
**File:** `/app/api/admin/users/route.js`

* **Test Case 1: Get All Users**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/admin/users`

* **Test Case 2: Create New Admin User**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/admin/users`
    * **Body (JSON):**
        ```json
        {
          "username": "new_admin_user",
          "email": "admin2@test.com",
          "password": "password123",
          "phone": "0991112222",
          "role": "admin"
        }
        ```

### 2.2 Manage Specific User
**File:** `/app/api/admin/users/[id]/route.js`

* **Test Case 1: Get User ID 1**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/admin/users/1`

* **Test Case 2: Update User Role**
    * **Method:** `PUT`
    * **URL:** `http://localhost:3001/api/admin/users/1`
    * **Body (JSON):**
        ```json
        {
           "username": "test_customer_1_MOD",
           "email": "customer1@test.com",
           "phone": "0812345678",
           "role": "shop"
        }
        ```

* **Test Case 3: Delete User**
    * **Method:** `DELETE`
    * **URL:** `http://localhost:3001/api/admin/users/1`

### 2.3 Get/Create Banners
**File:** `/app/api/admin/banners/route.js`

* **Test Case 1: Get All Banners (Admin)**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/admin/banners`

* **Test Case 2: Upload New Banner**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/admin/banners`
    * **Body (Form-Data):**
        * `image`: (Select a file)

### 2.4 Delete Banner
**File:** `/app/api/admin/banners/[bannerId]/route.js`

* **Test Case 1: Delete Banner ID 1**
    * **Method:** `DELETE`
    * **URL:** `http://localhost:3001/api/admin/banners/1`

* **Test Case 2: Delete Non-existent Banner**
    * **Method:** `DELETE`
    * **URL:** `http://localhost:3001/api/admin/banners/9999`

---

## 🏪 3. Shop Management APIs

### 3.1 Get My Restaurant
**File:** `/app/api/manage/restaurant/route.js`

* **Test Case 1: Get Restaurant Info (Shop 1)**
    * *Prerequisite:* Login as `test_shop_1`
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/manage/restaurant`

* **Test Case 2: Get Info (No Restaurant yet)**
    * *Prerequisite:* Login as new shop user
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/manage/restaurant`
    * *Expected:* 404 Not Found

### 3.2 Get/Create Menus
**File:** `/app/api/manage/menus/route.js`

* **Test Case 1: Get All Menus**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/manage/menus`

* **Test Case 2: Create Menu (JSON)**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/manage/menus`
    * **Body (JSON):**
        ```json
        {
          "name": "Khaomankai",
          "description": "Steamed chicken with rice",
          "price": 50,
          "category": "Main Course",
          "is_available": true,
          "imagebase64": null
        }
        ```

### 3.3 Manage Specific Menu
**File:** `/app/api/manage/menus/[menuId]/route.js`

* **Test Case 1: Get Menu Detail**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/manage/menus/1`

* **Test Case 2: Update Menu Price**
    * **Method:** `PUT`
    * **URL:** `http://localhost:3001/api/manage/menus/1`
    * **Body (JSON):**
        ```json
        {
           "name": "Roasted Duck (Updated)",
           "description": "Delicious duck",
           "price": 400,
           "category": "Main Course",
           "is_available": true
        }
        ```

* **Test Case 3: Delete Menu**
    * **Method:** `DELETE`
    * **URL:** `http://localhost:3001/api/manage/menus/1`

### 3.4 Get Shop Orders
**File:** `/app/api/manage/orders/route.js`

* **Test Case 1: Get All Incoming Orders**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/manage/orders`

* **Test Case 2: Get Orders (Not Shop Owner)**
    * *Prerequisite:* Login as Customer
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/manage/orders`
    * *Expected:* 403 Forbidden

### 3.5 Update Order Status
**File:** `/app/api/manage/orders/[orderId]/route.js`

* **Test Case 1: Accept Order (Cooking)**
    * **Method:** `PUT`
    * **URL:** `http://localhost:3001/api/manage/orders/1`
    * **Body (JSON):**
        ```json
        { "status": "Cooking" }
        ```

* **Test Case 2: Complete Order**
    * **Method:** `PUT`
    * **URL:** `http://localhost:3001/api/manage/orders/1`
    * **Body (JSON):**
        ```json
        { "status": "Completed" }
        ```

---

## 🌏 4. Public & Customer APIs

### 4.1 Get Banners (Public)
**File:** `/app/api/banners/route.js`

* **Test Case 1: Fetch Banners**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/banners`

* **Test Case 2: Verify Active Status**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/banners`
    * *Check:* Should only return active banners.

### 4.2 Get Restaurants
**File:** `/app/api/restaurants/route.js`

* **Test Case 1: Get All Restaurants**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/restaurants`

* **Test Case 2: Create Restaurant (Shop Owner)**
    * *Prerequisite:* Login as `test_shop_2` (User ID 3)
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/restaurants`
    * **Body (Form-Data):**
        * `name`: "New Shop"
        * `phone`: "022223333"
        * `slug`: "new-shop"
        * `address`: "Bangkok"
        * `image`: (file)

### 4.3 Get Shop by Slug
**File:** `/app/api/shop/[slug]/route.js`

* **Test Case 1: Get Shop Detail**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/shop/mk-restaurant-salaya`

* **Test Case 2: Shop Not Found**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/shop/invalid-slug-123`

### 4.4 Create Order
**File:** `/app/api/orders/route.js`

* **Test Case 1: Place Order**
    * *Prerequisite:* Login as Customer
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/orders`
    * **Body (JSON):**
        ```json
        {
          "cartItems": [
            {
              "id": 1,
              "price": "฿499.00",
              "quantity": 1,
              "restaurant": { "id": 1 }
            }
          ],
          "total": 499.00,
          "paymentMethod": "Cash"
        }
        ```

* **Test Case 2: Place Empty Order**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/orders`
    * **Body (JSON):** `{"cartItems": []}`
    * *Expected:* 400 Bad Request

### 4.5 Get Order Items
**File:** `/app/api/orders/[orderId]/items/route.js`

* **Test Case 1: Get Items for Review**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/orders/1/items`

* **Test Case 2: Invalid Order ID**
    * **Method:** `GET`
    * **URL:** `http://localhost:3001/api/orders/999/items`

### 4.6 Submit Review
**File:** `/app/api/reviews/route.js`

* **Test Case 1: Submit Review**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/reviews`
    * **Body (JSON):**
        ```json
        {
          "orderCartId": 1,
          "reviews": [
            { "menuId": 1, "rating": 5, "comment": "Great food!" }
          ]
        }
        ```

* **Test Case 2: Missing Data**
    * **Method:** `POST`
    * **URL:** `http://localhost:3001/api/reviews`
    * **Body (JSON):** `{}`
    * *Expected:* 400 Bad Request