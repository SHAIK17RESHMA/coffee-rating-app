const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS coffees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      totalRating INTEGER DEFAULT 0,
      ratingCount INTEGER DEFAULT 0
    )
  `);

  db.get("SELECT COUNT(*) AS count FROM coffees", (err, row) => {
    if (row.count === 0) {
      const coffees = [
        "Espresso",
        "Latte",
        "Cappuccino",
        "Americano",
        "Mocha",
        "Cold Brew"
      ];

      coffees.forEach((coffee) => {
        db.run(
          "INSERT INTO coffees (name, totalRating, ratingCount) VALUES (?,0,0)",
          [coffee]
        );
      });
    }
  });
});

app.locals.db = db;

const coffeeRoutes = require("./routes/coffeeRoutes");
app.use("/api", coffeeRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});