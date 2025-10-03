const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");


dotenv.config();

const app = express();


app.use(cors()); 
app.use(express.json()); 


const authRoutes = require("./routes/auth");
const credentialRoutes = require("./routes/credentials");


app.use("/api/auth", authRoutes);
app.use("/api/credentials", credentialRoutes);


const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" MongoDB connected");
    app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error(" DB connection error:", err.message);
    process.exit(1); 
  });
