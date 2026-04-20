import mongoose from "mongoose";
import recipeSchema from "../recipes/schema.js";
const userSchema = new mongoose.Schema( {
    _id: String,
    username: { type: String, required: true, unique: true},
    password: { type: String, required: true},
    email: String,
    role: {
        type: String,
        enum: ["GENERAL", "MODERATOR"],
        default: "GENERAL"
    },
    savedRecipes: [recipeSchema]

}, {collection: "users"})

export default userSchema;