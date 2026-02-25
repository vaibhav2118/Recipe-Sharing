import React from 'react';
import { motion } from 'framer-motion';

const FilterBar = ({ activeFilter, setActiveFilter, categories }) => {
  return (
    <div style={{ display: 'flex', gap: '0.8rem', overflowX: 'auto', padding: '1rem 0', scrollbarWidth: 'none' }}>
      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
      {['All', ...categories].map((cat) => (
        <motion.button
          key={cat}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveFilter(cat)}
          style={{
            padding: '0.6rem 1.5rem',
            borderRadius: '25px',
            border: activeFilter === cat ? 'none' : '1px solid var(--glass-border)',
            background: activeFilter === cat ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
            color: 'white',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            fontWeight: 500,
            transition: 'background 0.3s ease'
          }}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );
};

export default FilterBar;
