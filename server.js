const express = require("express");
const app = express();
const data = require("./results.json");

app.use(express.static("public"));

app.get("/get-result", (req, res) => {
  const roll = req.query.roll;

  if (data[roll]) {
    res.json(data[roll]);
  } else {
    res.status(404).json({ error: "Result not found" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});