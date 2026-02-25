const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Recipe = require('./models/Recipe');

dotenv.config();

const recipes = [
  {
    title: 'Spiced Shakshuka',
    description: 'A vibrant, middle eastern breakfast classic with poached eggs in a spicy tomato sauce.',
    ingredients: [
      { name: 'Eggs', amount: '4' },
      { name: 'Tomatoes', amount: '400g' },
      { name: 'Onion', amount: '1 large' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Sauté onions and peppers until soft.' },
      { stepNumber: 2, text: 'Add spices and tomatoes, simmer for 10 mins.' },
      { stepNumber: 3, text: 'Crack eggs on top and cover until whites are set.' }
    ],
    category: 'Breakfast',
    cookingTime: 25,
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80',
    author: 'Chef Amina'
  },
  {
    title: 'Truffle Mushroom Risotto',
    description: 'Creamy Arborio rice with wild mushrooms and a drizzle of truffle oil.',
    ingredients: [
      { name: 'Arborio Rice', amount: '300g' },
      { name: 'Mushrooms', amount: '250g' },
      { name: 'Truffle Oil', amount: '1 tbsp' }
    ],
    category: 'Dinner',
    cookingTime: 45,
    difficulty: 'Hard',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
    author: 'Chef Giovanni'
  },
  {
    title: 'Fresh Mango Salsa',
    description: 'Zesty and sweet mango salsa perfect for summer tacos or chips.',
    ingredients: [
      { name: 'Mango', amount: '2 ripe' },
      { name: 'Lime', amount: '1' },
      { name: 'Cilantro', amount: 'handful' }
    ],
    category: 'Snack',
    cookingTime: 15,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1516100882582-76c97882d92c?auto=format&fit=crop&w=800&q=80',
    author: 'Chef Sofia'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Recipe.deleteMany({});
    await Recipe.insertMany(recipes);
    console.log('Database Seeded Successfully!');
    process.exit();
  } catch (err) {
    console.error('Seeding Error:', err);
    process.exit(1);
  }
};

seedDB();
