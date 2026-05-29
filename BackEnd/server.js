require("dotenv").config();
const express = require("express");
const workoutRoutes = require("./routes/workouts");
const mongoose = require("mongoose");
const userRoutes = require("./routes/user");
// express app
const app = express();

// connecting to data base
mongoose
  .connect(process.env.MONG_URI)
  .then(res => {
    console.log("connection made");
    // listening on port 4000
    app.listen(process.env.PORT, "0.0.0.0", () => {
      console.log(`server up`);
    });
  })
  .catch(err => {
    console.log("connection failed");
  });

//MiddleWare

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// routes

app.use("/api/workouts", workoutRoutes);
app.use("/api/user", userRoutes);
