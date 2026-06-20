 import React from 'react';

const Navbar = ({ cartCount }) => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>MyStore 🛍️</div>s
      <div style={styles.styles?.logo || styles.logo}>MyStore 🛍️</div>

      {/* 2. Navigation Links */}
      <ul style={styles.navLinks}>
        <li style={styles.link}>Home</li>
        <li style={styles.link}>Products</li>
        <li style={styles.link}>About</li>
      </ul>

      {/* 3. Cart Icon */}
      <div style={styles.cart}>
        🛒 
        {cartCount > 0 && <span style={styles.cartCount}>{cartCount}</span>}
      </div>
    </nav>
  );
};

// Simple inline styling to make it look nice immediately
const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: '#1a1a1a',
    color: 'white',
    fontFamily: 'sans-serif',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '20px',
    margin: 0,
    padding: 0,
  },
  link: {
    cursor: 'pointer',
    fontSize: '16px',
  },
  cart: {
    fontSize: '20px',
    cursor: 'pointer',
    position: 'relative',
  },
  cartCount: {
    backgroundColor: 'red',
    color: 'white',
    borderRadius: '50%',
    padding: '2px 6px',
    fontSize: '12px',
    marginLeft: '5px',
    fontWeight: 'bold',
  }
};

export default Navbar;