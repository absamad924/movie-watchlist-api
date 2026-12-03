import express from "express";
import movieRoute from './routes/movieRoutes.js'
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";
import authRoute from './routes/authRoutes.js'
import watchlistRoute from './routes/watchlistRoute.js'

config()
connectDB()

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/movies", movieRoute)
app.use('/auth', authRoute)
app.use('/watchlist', watchlistRoute)


const Server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

process.on("unhandledRejection", (err)=>{
  console.error("unhandled Rejection:", err);
  Server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception:", err);
  await disconnectDB();
  process.exit(1);
});

process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefullly");
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});