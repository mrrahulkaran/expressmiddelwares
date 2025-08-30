const adminAuth = (req, res, next) => {
  const token = "xyz";
  console.log("admin auth is checked");

  if (token === "xyz") {
    next();
  } else {
    res.status(401).send("<h1>Unauthorized</h1>");
  }
};

module.exports = { adminAuth };
