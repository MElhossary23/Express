exports.getHome = (req, res) => {
  res.status(200).json({
    message: "Welcome",
    version: "1.0"
  });
};