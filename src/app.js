const express = require("express");
const app = express();
const { userAuth } = require("./middelwares/userAuth");

app.get("/user/data", userAuth, (req, res, next) => {
  res.send("<h1>user data is send</h1>");
});
app.post("/user/login", (req, res, next) => {
  res.send("<h1>user is logged in Successfully</h1>");
});
app.patch("/user/data", userAuth, (req, res, next) => {
  res.send("<h1>user data is updated</h1>");
});

app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`);
});
