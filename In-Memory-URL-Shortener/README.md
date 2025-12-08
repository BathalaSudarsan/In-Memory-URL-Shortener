# 🔗 In-Memory URL Shortener (Bitly Clone)  
**Backend: Node.js + Express | Frontend: React (Single Page) | Storage: In-Memory**

A high-performance **Bitly-like URL Shortener** built using **Node.js, Express, and React** that stores all data in **memory (no database)**. This project demonstrates **core backend engineering fundamentals** such as:

- REST API design  
- In-memory caching  
- Hash-based lookup  
- URL redirection  
- Click analytics  
- Expiry handling  
- Clean layered architecture  

This project is fully suitable for **SDE roles at product-based companies**.

---

## ✅ Features

- ✅ Shorten long URLs into compact short links  
- ✅ One-click redirection using short URLs  
- ✅ Click count tracking  
- ✅ 24-hour automatic URL expiry  
- ✅ In-memory storage (O(1) lookup)  
- ✅ Single-page React frontend  
- ✅ Clean MVC backend architecture  
- ✅ CORS enabled for frontend-backend communication  
- ✅ Debug API to inspect in-memory data  

---

## ✅ Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | React (CDN), HTML, CSS |
| Backend | Node.js, Express.js |
| ID Generator | nanoid |
| Storage | In-Memory JavaScript Object |
| Dev Tool | Nodemon |

---

## ✅ Project Folder Structure

url-shortener/
│
├── backend/
│ ├── server.js
│ ├── routes/
│ │ └── urlRoutes.js
│ ├── controllers/
│ │ └── urlController.js
│ ├── services/
│ │ └── urlService.js
│ └── data/
│ └── store.js
│
└── frontend/
├── index.html
└── src/
├── App.js
├── App.css
└── main.js



---

## ✅ System Flow (How It Works)

1. User enters a long URL in the React UI.  
2. Frontend sends a `POST` request to `/api/shorten`.  
3. Server generates a **7-character unique ID** using `nanoid`.  
4. URL is stored in memory like:

```json
{
  "PBtUZdz": {
    "longUrl": "https://leetcode.com/problemset/",
    "clicks": 3,
    "expiry": 1765258314664
  }
}


5.When a user opens the short URL:

http://localhost:5000/api/PBtUZdz


Click count increases

User is redirected to the original URL

Expired links are rejected automatically

API Endpoints
1️⃣ Shorten URL

POST /api/shorten

Request Body:
{
  "longUrl": "https://leetcode.com/problemset/"
}

Response:
{
  "shortUrl": "http://localhost:5000/api/PBtUZdz"
}

2️⃣ Redirect to Original URL

GET /api/:shortId

Example:

http://localhost:5000/api/PBtUZdz


Redirects to:

https://leetcode.com/problemset/

3️⃣ Debug API (View All In-Memory Data)
GET http://localhost:5000/api/debug/all

Sample Response:
{
  "PBtUZdz": {
    "longUrl": "https://leetcode.com/problemset/",
    "clicks": 3,
    "expiry": 1765258314664
  }
}

✅ Time & Space Complexity
Operation	   Time	   Space
Shorten URL	   O(1)	    O(1)
Redirect URL	O(1)	O(1)
Click Tracking	O(1)	O(1)

All lookups use hash-based in-memory objects.

✅ Installation & Setup
🔧 Backend Setup
cd backend
npm init -y
npm install express cors nanoid
npm install nodemon --save-dev
npx nodemon server.js


Server runs at:

http://localhost:5000

🎨 Frontend Setup

No build tools required.
Just open:
frontend/index.html
directly inside your browser.



Future Enhancements

✅ Redis-based storage

✅ Rate limiting

✅ QR code generation

✅ User authentication

✅ Custom short aliases

✅ Admin analytics dashboard


Author
SUDARSAN BATHALA
Backend Developer | SDE Aspirant