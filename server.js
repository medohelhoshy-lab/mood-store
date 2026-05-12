const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.use(express.json());
app.use(express.static(".")); // مهم لعرض الصور والـ HTML

const db = new sqlite3.Database("database.db");

// جدول المستخدمين
db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT
)
`);

// المنتجات (بصور من فولدر images)
app.get("/products", (req, res) => {
  res.json([
    {
      name: "T-shirt",
      price: 200,
      category: "casual",
      image: "images/tshirt.jpg"
    },
    {
      name: "Jeans",
      price: 400,
      category: "casual",
      image: "images/jeans.jpg"
    },
    {
      name: "Suit",
      price: 1000,
      category: "formal",
      image: "images/suit.jpg"
    },
    {
      name: "Watch",
      price: 700,
      category: "formal",
      image: "images/watch.jpg"
    },
    {
      name: "Sneakers",
      price: 500,
      category: "sport",
      image: "images/sneakers.jpg"
    },
    {
      name: "Shorts",
      price: 150,
      category: "sport",
      image: "images/shorts.jpg"
    }
  ]);
});

// تسجيل حساب
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  db.run(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, password],
    () => res.send("تم التسجيل")
  );
});

// تسجيل دخول
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, user) => {
      if (user) {
        res.send("تم تسجيل الدخول");
      } else {
        res.send("بيانات غلط");
      }
    }
  );
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running...");
});