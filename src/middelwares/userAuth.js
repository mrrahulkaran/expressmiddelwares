const userAuth = (req, res, next) => {
  const token = "xyz";
  console.log("user auth is checked");

  if (token === "xyz") {
    next();
  } else {
    res.status(401).send("<h1>Unauthorized</h1>");
  }
};

module.exports = { userAuth };
