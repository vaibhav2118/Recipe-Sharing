import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Utensils, Globe, ShieldCheck } from 'lucide-react';

const LandingPage = ({ onExplore }) => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hero Section */}
      <section style={{ 
        height: '90vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center'
      }}>
        {/* Background Decorative Circles */}
        <div style={{ 
          position: 'absolute', 
          top: '-10%', 
          right: '-10%', 
          width: '500px', 
          height: '500px', 
          background: 'radial-gradient(circle, rgba(255, 87, 34, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }} />
        <div style={{ 
          position: 'absolute', 
          bottom: '-10%', 
          left: '-10%', 
          width: '600px', 
          height: '600px', 
          background: 'radial-gradient(circle, rgba(76, 175, 80, 0.05) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)'
        }} />

        <div className="container" style={{ zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 style={{ color: 'var(--accent-primary)', fontSize: '1.5rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              Culinary Excellence
            </h2>
            <h1 style={{ fontSize: 'env(safe-area-inset-top, 5rem)', fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
              Master the Art of <br />
              <span style={{ color: 'var(--accent-primary)' }}>Flavor Fusion</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
              Join a community of passionate chefs and home cooks. Share secrets, discover global cuisines, and transform your kitchen into a five-star studio.
            </p>
            
            <motion.button 
              onClick={onExplore}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              style={{ fontSize: '1.1rem', padding: '1.2rem 3rem', display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}
            >
              Start Exploring <ChevronRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '8rem 0', background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {[
              { icon: <Utensils color="var(--accent-primary)" />, title: 'Curated Recipes', desc: 'Handpicked recipes from top chefs around the world, tested for perfection.' },
              { icon: <Globe color="var(--accent-secondary)" />, title: 'Global Community', desc: 'Connect with food lovers from every corner of the globe and share your culture.' },
              { icon: <ShieldCheck color="#2196F3" />, title: 'Verified Content', desc: 'High-quality images and clear instructions for a seamless cooking experience.' }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-morphism"
                style={{ padding: '3rem 2rem', textAlign: 'center' }}
              >
                <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <footer style={{ padding: '4rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
        <p style={{ color: 'var(--text-secondary)', opacity: 0.6 }}>
          © 2026 FlavorFusion. Elevating home cooking to an art form.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
