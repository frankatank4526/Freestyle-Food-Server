import { v4 as uuidv4 } from "uuid";
import model from "./model.js";
import UserModel from "../users/model.js";
import UsersDao from "../users/dao.js";
export default function RecipesDao() {
    const userDao = UsersDao();
    async function createRecipe(recipe, userId) {
        const newRecipe = { ...recipe, _id: uuidv4() };
        await UserModel.updateOne({_id: userId}, {$push: {savedRecipes: newRecipe}});
        return newRecipe;
        
    }
    async function deleteRecipe(recipeId, userId) {
        
        const status = await UserModel.updateOne(
            {_id: userId },
            {$pull: { savedRecipes: {_id: recipeId}}}
        );
        return status;
        
    }
    async function updateRecipe(recipeId, recipeUpdates, userId) {
        const user = await userDao.findUserById(userId);
        const recipe = user.savedRecipes.id(recipeId);
        Object.assign(recipe, recipeUpdates);
        await user.save();
        return recipe;
    }

    async function findAllUserRecipes(userId) {
        const user = await userDao.findUserById(userId);
        return user.savedRecipes; 
    }
    
    async function findRecipeById(recipeId) {
        const allRecipes = await findAllRecipes();
        const recipe = allRecipes.find((recipe) => recipe._id === recipeId);
        console.log(recipe);
        return recipe;
    }

    async function findAllRecipes() {
        const users = await userDao.findAllUsers();
        // ChatGPT suggested using a flatmap for adding all 
        // recipes. Makes sense since it solves issue of 
        // having to do .map().map() or two forEach()s

        let allRecipes = users.flatMap(user => user.savedRecipes);
        return allRecipes;
    }

    return {
        createRecipe, deleteRecipe, updateRecipe, findAllUserRecipes, findRecipeById
    };
}
