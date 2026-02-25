import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Clock, ChefHat, Flame, Loader2, Trash2, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FilterBar from './components/FilterBar';
import RecipeForm from './components/RecipeForm';
import RecipeDetail from './components/RecipeDetail';
import LandingPage from './components/LandingPage';
import { getRecipes, createRecipe, deleteRecipe } from './api';

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Drink', 'Vegan', 'Vegetarian'];

  const fetchRecipes = async () => {
    if (currentPage !== 'dashboard') return;
    setLoading(true);
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (activeFilter !== 'All') params.category = activeFilter;
      
      const res = await getRecipes(params);
      setRecipes(res.data.data);
    } catch (err) {
      console.error('Error fetching recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentPage === 'dashboard') {
      const delayDebounceFn = setTimeout(() => {
        fetchRecipes();
      }, 500);
      return () => clearTimeout(delayDebounceFn);
    }
  }, [searchQuery, activeFilter, currentPage]);

  const handleCreateRecipe = async (data) => {
    try {
      await createRecipe(data);
      setIsFormOpen(false);
      fetchRecipes();
    } catch (err) {
      alert('Error sharing recipe: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteRecipe = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(id);
        fetchRecipes();
      } catch (err) {
        alert('Error deleting recipe');
      }
    }
  };

  if (currentPage === 'landing') {
    return <LandingPage onExplore={() => setCurrentPage('dashboard')} />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container"
    >
      {/* Header / Brand */}
      <header style={{ padding: '3rem 0', textAlign: 'center', position: 'relative' }}>
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => setCurrentPage('landing')}
          style={{ position: 'absolute', left: 0, top: '4rem', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '0.9rem' }}
        >
          ← Back to Home
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: '4rem', marginBottom: '0.5rem', color: 'var(--accent-primary)' }}
        >
          Flavor<span style={{ color: 'white' }}>Fusion</span>
        </motion.h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Discover the art of cooking with premium, curated recipes.
        </p>
      </header>

      {/* Search & Filter Section */}
      <section style={{ marginBottom: '3rem' }}>
        <div className="glass-morphism" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              className="input-field" 
              placeholder="Search dishes, ingredients, or cuisines..." 
              style={{ paddingLeft: '3rem' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <FilterBar 
          categories={categories} 
          activeFilter={activeFilter} 
          setActiveFilter={setActiveFilter} 
        />
      </section>

      {/* Recipe Grid */}
      <main style={{ paddingBottom: '4rem', minHeight: '400px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px', color: 'var(--accent-primary)' }}>
            <Loader2 className="animate-spin" size={48} />
          </div>
        ) : recipes.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            <AnimatePresence>
              {recipes.map((recipe, index) => (
                <motion.div 
                  key={recipe._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-morphism"
                  style={{ overflow: 'hidden', position: 'relative' }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                >
                  <div style={{ height: '220px', position: 'relative' }}>
                    <img 
                      src={recipe.image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80'} 
                      alt={recipe.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
                       <div style={{ background: 'rgba(0,0,0,0.7)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Clock size={14} /> {recipe.cookingTime} mins
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--accent-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>{recipe.category}</span>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{recipe.difficulty}</span>
                    </div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>{recipe.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {recipe.description}
                    </p>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          onClick={() => setSelectedRecipe(recipe)}
                          className="btn-primary" 
                          style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                        >
                          <Eye size={14} /> View
                        </button>
                        <button 
                          onClick={(e) => handleDeleteRecipe(e, recipe._id)}
                          style={{ padding: '0.5rem', background: 'rgba(255, 68, 68, 0.1)', border: 'none', color: '#ff4444', borderRadius: '8px', cursor: 'pointer' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                        <ChefHat size={16} />
                        <span style={{ fontSize: '0.8rem' }}>{recipe.author || 'Anonymous'}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
            <p style={{ fontSize: '1.2rem' }}>No recipes found matching your criteria.</p>
            <button 
              className="btn-primary" 
              style={{ marginTop: '1.5rem' }}
              onClick={() => { setSearchQuery(''); setActiveFilter('All'); }}
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsFormOpen(true)}
        style={{
          position: 'fixed',
          bottom: '2.5rem',
          right: '2.5rem',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'var(--accent-primary)',
          color: 'white',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 30px rgba(255, 87, 34, 0.5)',
          cursor: 'pointer',
          zIndex: 100
        }}
      >
        <Plus size={32} />
      </motion.button>

      {/* Modals */}
      <AnimatePresence>
        {isFormOpen && (
          <RecipeForm 
            isOpen={isFormOpen} 
            onClose={() => setIsFormOpen(false)} 
            onSubmit={handleCreateRecipe}
          />
        )}
        {selectedRecipe && (
          <RecipeDetail 
            recipe={selectedRecipe} 
            onClose={() => setSelectedRecipe(null)} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default App;
