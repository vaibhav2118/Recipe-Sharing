# Recipe Sharing App

A full-stack web application that allows users to discover, share, and manage their favorite recipes.

## Features

- **Browse Recipes**: Discover new and exciting recipes with an intuitive, premium glassmorphic UI.
- **Advanced Search & Filtering**: Easily find recipes based on ingredients, categories, or keywords.
- **User Submissions**: Users can submit their own recipes easily using a dedicated submission form.
- **RESTful API**: Node.js/Express backend providing endpoints for recipe management.
- **Data Persistence**: MongoDB database for robust data storage.
- **Modern UI**: Built with React, Vite, Framer Motion, and Lucide React for a responsive, interactive experience.

## Tech Stack

### Frontend

- React 19
- Vite
- Axios
- Framer Motion
- Lucide React

### Backend

- Node.js
- Express
- MongoDB & Mongoose
- Multer (for file uploads)
- Zod (for schema validation)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB instance running locally or on MongoDB Atlas

### Installation

1. **Clone the repository** (if applicable):

   ```bash
   git clone <repository-url>
   cd "Recipe sharing"
   ```

2. **Setup Backend**:

   ```bash
   cd backend
   npm install
   # Create a .env file with your environment variables (MONGODB_URI, PORT, etc.)
   # Start the server
   npm start

   # Optional: To seed the database with initial data
   npm run seed
   ```

3. **Setup Frontend**:

   ```bash
   # Open a new terminal window/tab
   cd client
   npm install
   # Start the development server
   npm run dev
   ```

4. **Access the Application**:
   Open your browser and navigate to the address shown by Vite (usually `http://localhost:5173`).

## Project Structure

- `/client`: Contains the React frontend web application.
- `/backend`: Contains the Node.js/Express server logic, routes, controllers, and MongoDB models.
