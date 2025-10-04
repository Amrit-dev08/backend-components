// This is the entry point of the auth component
const authRoutes = require("./authRoutes");

module.exports = function () {
  return authRoutes; // returns the routes as a plug-and-play component
};
