import express from "express";
import cors from "cors";

const app = express();

// Middlewares
app.use(
  cors({
    origin: "*", // for now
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