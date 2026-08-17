require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`\n🎬  Brew Movie API`);
  console.log(`   ↳ http://localhost:${PORT}`);
  console.log(`   ↳ ENV: ${process.env.NODE_ENV || "development"}\n`);
});

// Graceful shutdown on SIGTERM (Render / Heroku sends this before restart)
process.on("SIGTERM", () => {
  console.log("SIGTERM received — closing server gracefully");
  server.close(() => process.exit(0));
});
