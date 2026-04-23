import "dotenv/config";
import session from "express-session";
import express from 'express';
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./freestyle-food/users/routes.js";
import RecipesRoutes from "./freestyle-food/recipes/routes.js";
const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/freestyle-food"
mongoose.connect(CONNECTION_STRING);
const app = express();
app.use(cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000"
}
));
const sessionOptions = {
  secret: process.env.SESSION_SECRET || "freestyle-food",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
    domain: process.env.SERVER_URL,
  };
}
app.use(session(sessionOptions));
app.use(express.json());
UserRoutes(app);
RecipesRoutes(app);
app.listen(process.env.PORT || 4000);