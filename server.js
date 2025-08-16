const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors()); // React'ın portundan gelen istekleri açıyoruz

app.get("/toplamyagis", async (req, res) => {
  try {
    const tarih = req.query.tarih || "2025-08-16";

    const response = await axios.get(
      `https://servis.mgm.gov.tr/web/sondurumlar/toplamyagis?tarih=${tarih}`,
      {
        headers: {
          "Accept": "application/json",
          "Referer": "https://mgm.gov.tr"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "API request failed" });
  }
});

app.listen(PORT, () => console.log(`Proxy server running on port ${PORT}`));
