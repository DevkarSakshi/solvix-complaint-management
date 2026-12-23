const express = require("express");
const cors = require("cors");
const complaintRoutes = require("./routes/complaintRoutes");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/complaints", complaintRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Solvix API is running!" });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});