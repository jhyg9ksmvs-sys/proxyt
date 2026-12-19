
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "BLAXK",
    status: "online",
    message: "BLAXK backend is running"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    service: "BLAXK Browser Backend",
    version: "1.0.0"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`BLAXK running on port ${PORT}`);
});
