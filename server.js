

const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors({
  origin: "https://jhyg9ksmvs-sys.github.io"
}));
const PORT = process.env.PORT || 3000;

app.use(express.json());

const allowedDomains = [
  "google.com",
  "www.google.com",
  "youtube.com",
  "www.youtube.com",
  "poki.com",
  "www.poki.com",
  "crazygames.com",
  "www.crazygames.com",
  "chess.com",
  "www.chess.com",
  "github.com",
  "www.github.com",
  "minecraft.net",
  "www.minecraft.net",
  "roblox.com",
  "www.roblox.com",
  "orteil.dashnet.org",
  "play2048.co"
];

function validateUrl(value) {
  try {
    const url = new URL(value);

    if (url.protocol !== "https:") return null;
    if (!allowedDomains.includes(url.hostname)) return null;

    return url;
  } catch {
    return null;
  }
}

app.get("/", (req, res) => {
  res.json({
    name: "BLAXK",
    status: "online",
    version: "2.0.0"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    service: "BLAXK Browser Backend",
    version: "2.0.0"
  });
});

app.post("/api/validate", (req, res) => {
  const { url } = req.body;

  if (typeof url !== "string") {
    return res.status(400).json({
      allowed: false,
      error: "A valid URL is required"
    });
  }

  const validated = validateUrl(url);

  if (!validated) {
    return res.status(403).json({
      allowed: false,
      error: "This domain is not approved"
    });
  }

  res.json({
    allowed: true,
    url: validated.href
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`BLAXK running on port ${PORT}`);
});
