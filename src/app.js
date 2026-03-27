import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api/auth", userRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/api/test", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});


export default app;