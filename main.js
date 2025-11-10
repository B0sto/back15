const express = require("express");
const productRoutes = require("./routes/productRoutes");
const loggerMiddleware = require("./middlewares/loggerMiddleware");

const app = express();
app.use(express.json());

app.use(loggerMiddleware);

app.get("/", (req, res) => {
  res.send("API is running (in-memory mode)");
});

app.use("/api/products", productRoutes);

app.get("/api/secret", (req, res) => {
  res.json({ message: "Secret route!" });
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
