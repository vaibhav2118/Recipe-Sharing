const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Recipe title is required'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true
    },
    ingredients: [{
        name: { type: String, required: true },
        amount: { type: String, required: true }
    }],
    instructions: [{
        stepNumber: { type: Number, required: true },
        text: { type: String, required: true }
    }],
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Drink', 'Vegan', 'Vegetarian'],
        default: 'Lunch'
    },
    cookingTime: {
        type: Number, // in minutes
        required: [true, 'Cooking time is required']
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Easy'
    },
    image: {
        type: String,
        default: 'default-recipe.jpg'
    },
    author: {
        type: String,
        required: true,
        default: 'Anonymous'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Add index for search
recipeSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
