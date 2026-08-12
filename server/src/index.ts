import express from "express";
import authRoutes from "./routes/auth.js";
import cors from "cors";
import jobRoutes from "./routes/jobs.js";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);

async function startServer() {
  try {
    console.log("Connected to PostgreSQL");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  } catch (error) {
    console.error(error);
  }
}

startServer();
