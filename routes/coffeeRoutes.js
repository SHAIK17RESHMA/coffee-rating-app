const express = require("express");
const router = express.Router();

router.get("/coffees", (req, res) => {
  const db = req.app.locals.db;

  db.all("SELECT * FROM coffees", [], (err, rows) => {
    if (err) return res.status(500).json(err);

    res.json(rows);
  });
});

router.post("/rate/:id", (req, res) => {
  const db = req.app.locals.db;

  const id = req.params.id;
  const rating = req.body.rating;

  db.run(
    `UPDATE coffees
     SET totalRating = totalRating + ?,
         ratingCount = ratingCount + 1
     WHERE id = ?`,
    [rating, id],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({ success: true });
    }
  );
});

module.exports = router;