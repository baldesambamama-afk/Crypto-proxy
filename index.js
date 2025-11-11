import express from "express";
import fetch from "node-fetch";
const app = express();

app.get("/top50", async (req, res) => {
  const response = await fetch("https://api.coincap.io/v2/assets?limit=50");
  const data = await response.json();
  const simplified = data.data.map(c => ({
    name: c.name,
    symbol: c.symbol,
    price: parseFloat(c.priceUsd)
  }));
  res.json(simplified);
});

app.listen(3000, () => console.log("Proxy running on port 3000"));
