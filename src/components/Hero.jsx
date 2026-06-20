 import React from 'react';

const Hero = () => {
  return (
    <div style={styles.heroContainer}>
      <h1 style={styles.title}>Summer Mega Sale! ☀️</h1>
      <p style={styles.subtitle}>Up to 50% off on premium gadgets, footwear, and accessories.</p>
      <button style={styles.heroBtn}>Shop Collection Now</button>
    </div>
  );
};

const styles = {
  heroContainer: {
    backgroundColor: '#0070f3',
    color: 'white',
    padding: '60px 20px',
    textAlign: 'center',
    fontFamily: 'sans-serif',
  },
  title: {
    fontSize: '40px',
    margin: '0 0 10px 0',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: '18px',
    margin: '0 0 25px 0',
    opacity: 0.9,
  },
  heroBtn: {
    backgroundColor: 'white',
    color: '#0070f3',
    border: 'none',
    borderRadius: '25px',
    padding: '12px 30px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
};

export default Hero;