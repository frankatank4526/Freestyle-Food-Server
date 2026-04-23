import RecipesDao from "./dao.js";
export default function RecipesRoutes(app) {
    const dao = RecipesDao();

    const createRecipeForUser = async (req, res) => {
        const currentUser = req.session["currentUser"];
        const { userId } = req.params;
        const recipe = req.body;
        if (userId === currentUser._id) {
            const newRecipe = await dao.createRecipe(recipe, userId);
            res.json(newRecipe);
        }
        else {
            res.status(401).json({ message: "Tried to create recipe; user authentication error." });
        }

    }
    const deleteRecipe = async (req, res) => {
        const { recipeId, userId } = req.params;
        const status = await dao.deleteRecipe(recipeId, userId);
        res.send(status);
    }
    const updateRecipe = async (req, res) => {
        const { recipeId, userId } = req.params;
        const recipeUpdates = req.body;
        const status = await dao.updateRecipe(recipeId, recipeUpdates, userId);
        res.send(status);
    }

    const findAllRecipesForUser = async (req, res) => {
        const { userId } = req.params;
        const allRecipes = await dao.findAllUserRecipes(userId);
        res.json(allRecipes);
    }

    const findRecipeById = async (req, res) => {
        const { recipeId } = req.params;
        const recipe = await dao.findRecipeById(recipeId);
        recipe ? res.json(recipe) : res.json(null);
    }

    app.get("/api/recipes/user/:recipeId", findRecipeById);
    app.get("/api/recipes/:userId", findAllRecipesForUser);
    app.put("/api/recipes/:userId/:recipeId", updateRecipe);
    app.delete("/api/recipes/:userId/:recipeId", deleteRecipe);
    app.post("/api/recipes/new/:userId/", createRecipeForUser);
}
