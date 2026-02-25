import React from 'react';
import { motion } from 'framer-motion';
import { X, Clock, ChefHat, Flame, Utensils, ListOrdered } from 'lucide-react';

const RecipeDetail = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.9)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-morphism"
        style={{ width: '100%', maxWidth: '900px', maxHeight: '90vh', overflowY: 'auto', padding: '0', position: 'relative' }}
      >
        <button onClick={onClose} style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', cursor: 'pointer', zIndex: 10, padding: '0.5rem', borderRadius: '50%' }}>
          <X size={24} />
        </button>

        <div style={{ height: '400px', width: '100%', position: 'relative' }}>
          <img 
            src={recipe.image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80'} 
            alt={recipe.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8))' }} />
          <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
            <span style={{ background: 'var(--accent-primary)', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1rem', display: 'inline-block' }}>{recipe.category}</span>
            <h2 style={{ fontSize: '3.5rem', lineHeight: 1 }}>{recipe.title}</h2>
          </div>
        </div>

        <div style={{ padding: '3rem' }}>
          <div style={{ display: 'flex', gap: '3rem', marginBottom: '3rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Time</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', fontWeight: 600 }}>
                <Clock size={20} color="var(--accent-primary)" /> {recipe.cookingTime} mins
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Difficulty</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', fontWeight: 600 }}>
                <Flame size={20} color="var(--accent-primary)" /> {recipe.difficulty}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Chef</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', fontWeight: 600 }}>
                <ChefHat size={20} color="var(--accent-primary)" /> {recipe.author || 'Anonymous'}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Utensils size={24} color="var(--accent-secondary)" /> Ingredients
              </h3>
              <ul style={{ listStyle: 'none' }}>
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} style={{ padding: '0.8rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{ing.name}</span>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{ing.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <ListOrdered size={24} color="var(--accent-secondary)" /> Method
              </h3>
              {recipe.instructions.map((step, i) => (
                <div key={i} style={{ marginBottom: '1.5rem', display: 'flex', gap: '1.5rem' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--accent-primary)', opacity: 0.3, minWidth: '30px' }}>
                    {(i + 1).toString().padStart(2, '0')}
                  </span>
                  <p style={{ paddingTop: '0.3rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RecipeDetail;
