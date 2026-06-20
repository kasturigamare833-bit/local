import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.text}>&copy; 2026 MyStore. All rights reserved.</p>
        <div style={styles.links}>
          <span style={styles.link}>Privacy Policy</span>
          <span style={styles.link}>Terms of Service</span>
          <span style={styles.link}>Contact Us</span>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#1a1a1a',
    color: '#888',
    padding: '20px 0',
    fontFamily: 'sans-serif',
    marginTop: '40px',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  text: {
    margin: 0,
    fontSize: '14px',
  },
  links: {
    display: 'flex',
    gap: '20px',
  },
  link: {
    fontSize: '13px',
    cursor: 'pointer',
    textDecoration: 'none',
  },
};

export default Footer;