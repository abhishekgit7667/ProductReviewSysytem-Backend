require("dotenv").config();

const express = require("express");
const cors = require("cors");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

require("./config/db");

app.use(cors());
app.use(express.json());
// routs 
app.use("/api/reviews", reviewRoutes);

app.get("/", (req, res) => {
  res.send("PRS Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});