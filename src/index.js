import express from "express";
import dotenv from "dotenv";
import { connect } from "./config/db.js";
import userRoutes from "./routes/user-routes.js";
import blogRoutes from "./routes/blog-route.js";
import profileRoutes from "./routes/profile-route.js";
import adventureRoutes from "./routes/adventure-route.js";
import cors from "cors";
import multer from "multer";

dotenv.config();
connect();
export const upload = multer({ dest: "uploads" });

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/user", userRoutes);

app.use("/api/blog", blogRoutes);

app.use("/api/profile", profileRoutes);

app.use("/api/adventure", adventureRoutes);

// app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${process.env.PORT}`);
});
