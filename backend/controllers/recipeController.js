const Recipe = require('../models/Recipe');

// @desc    Get all recipes with filtering
// @route   GET /api/recipes
exports.getRecipes = async (req, res) => {
    try {
        const { category, difficulty, maxTime, search, sort } = req.query;
        let query = {};

        // Search by title or description
        if (search) {
            query.$text = { $search: search };
        }

        // Filter by category
        if (category) {
            query.category = category;
        }

        // Filter by difficulty
        if (difficulty) {
            query.difficulty = difficulty;
        }

        // Filter by cooking time (less than or equal to)
        if (maxTime) {
            query.cookingTime = { $lte: Number(maxTime) };
        }

        let recipesQuery = Recipe.find(query);

        // Sorting
        if (sort) {
            const sortBy = sort.split(',').join(' ');
            recipesQuery = recipesQuery.sort(sortBy);
        } else {
            recipesQuery = recipesQuery.sort('-createdAt');
        }

        const recipes = await recipesQuery;
        res.status(200).json({
            success: true,
            count: recipes.length,
            data: recipes
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get single recipe
// @route   GET /api/recipes/:id
exports.getRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) {
            return res.status(404).json({ success: false, message: 'Recipe not found' });
        }
        res.status(200).json({ success: true, data: recipe });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Create new recipe
// @route   POST /api/recipes
exports.createRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.create(req.body);
        res.status(201).json({ success: true, data: recipe });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, message: messages });
        }
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Update recipe
// @route   PUT /api/recipes/:id
exports.updateRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!recipe) {
            return res.status(404).json({ success: false, message: 'Recipe not found' });
        }
        res.status(200).json({ success: true, data: recipe });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Delete recipe
// @route   DELETE /api/recipes/:id
exports.deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findByIdAndDelete(req.params.id);
        if (!recipe) {
            return res.status(404).json({ success: false, message: 'Recipe not found' });
        }
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
