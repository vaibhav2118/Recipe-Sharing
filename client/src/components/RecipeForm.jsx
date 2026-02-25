import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Trash2 } from 'lucide-react';

const RecipeForm = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Lunch',
    cookingTime: '',
    difficulty: 'Easy',
    ingredients: [{ name: '', amount: '' }],
    instructions: [{ stepNumber: 1, text: '' }]
  });

  const handleAddField = (field) => {
    if (field === 'ingredients') {
      setFormData({ ...formData, ingredients: [...formData.ingredients, { name: '', amount: '' }] });
    } else {
      setFormData({ 
        ...formData, 
        instructions: [...formData.instructions, { stepNumber: formData.instructions.length + 1, text: '' }] 
      });
    }
  };

  const removeItem = (field, index) => {
    const list = [...formData[field]];
    list.splice(index, 1);
    setFormData({ ...formData, [field]: list });
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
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
        style={{ width: '100%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem', position: 'relative' }}
      >
        <button onClick={onClose} style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
          <X size={24} />
        </button>

        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Share Your Masterpiece</h2>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Recipe Title</label>
              <input 
                className="input-field" 
                placeholder="e.g. Grandma's Secret Pasta" 
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Category</label>
              <select 
                className="input-field"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                {['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Drink', 'Vegan', 'Vegetarian'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Description</label>
            <textarea 
              className="input-field" 
              style={{ minHeight: '100px' }} 
              placeholder="Tell us the story behind this recipe..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Cooking Time (mins)</label>
              <input 
                type="number" 
                className="input-field" 
                required
                value={formData.cookingTime}
                onChange={(e) => setFormData({...formData, cookingTime: e.target.value})}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Difficulty</label>
              <select 
                className="input-field"
                value={formData.difficulty}
                onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          {/* Ingredients */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem' }}>Ingredients</h3>
              <button type="button" onClick={() => handleAddField('ingredients')} className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                <Plus size={14} /> Add
              </button>
            </div>
            {formData.ingredients.map((ing, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                <input 
                  className="input-field" 
                  placeholder="Ingredient" 
                  style={{ flex: 2 }} 
                  value={ing.name}
                  onChange={(e) => {
                    const ings = [...formData.ingredients];
                    ings[idx].name = e.target.value;
                    setFormData({...formData, ingredients: ings});
                  }}
                />
                <input 
                  className="input-field" 
                  placeholder="Amt" 
                  style={{ flex: 1 }}
                  value={ing.amount}
                  onChange={(e) => {
                    const ings = [...formData.ingredients];
                    ings[idx].amount = e.target.value;
                    setFormData({...formData, ingredients: ings});
                  }}
                />
                {formData.ingredients.length > 1 && (
                  <button type="button" onClick={() => removeItem('ingredients', idx)} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}>
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Instructions */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem' }}>Instructions</h3>
              <button type="button" onClick={() => handleAddField('instructions')} className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                <Plus size={14} /> Add Step
              </button>
            </div>
            {formData.instructions.map((step, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', marginBottom: '0.8rem', alignItems: 'flex-start' }}>
                <span style={{ padding: '0.8rem 0', color: 'var(--accent-primary)', fontWeight: 'bold', minWidth: '20px' }}>{idx + 1}.</span>
                <textarea 
                  className="input-field" 
                  placeholder={`Step ${idx + 1} instructions...`} 
                  style={{ flex: 1, minHeight: '80px' }} 
                  value={step.text}
                  required
                  onChange={(e) => {
                    const steps = [...formData.instructions];
                    steps[idx].text = e.target.value;
                    setFormData({...formData, instructions: steps});
                  }}
                />
                {formData.instructions.length > 1 && (
                  <button type="button" onClick={() => removeItem('instructions', idx)} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer', paddingTop: '0.8rem' }}>
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Publish Recipe
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default RecipeForm;
