import express from "express";
import cors from "cors";

const app = express();

// Middlewares
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://lead-management-frontend-bzkb.vercel.app/"
    ],
    methods: ["GET", "POST", "PUT"],
    credentials: true,
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

// Health check route (Testing)
app.get("/", (req, res) => {
  res.send("API is running");
});

// Routes import
import leadRouter from "./routes/lead.route.js";

// Routes declaration
app.use("/api/v1/leads", leadRouter);

export { app } ;