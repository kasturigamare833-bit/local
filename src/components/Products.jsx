import React from 'react';

const Products = ({ addToCart }) => {
  
  const productList = [
    { id: 1, name: 'Cool Running Shoes', price: '$79.99', img: '👟' },
    { id: 2, name: 'Wireless Headphones', price: '$129.99', img: '🎧' },
    { id: 3, name: 'Smart Watch Series 5', price: '$199.99', img: '⌚' },
    { id: 4, name: 'Classic Backpack', price: '$45.00', img: '🎒' },
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Featured Products</h2>
      
      <div style={styles.grid}>
        {productList.map((product) => (
          <div key={product.id} style={styles.card}>
            <div style={styles.productImg}>{product.img}</div>
            <h3 style={styles.productName}>{product.name}</h3>
          <button style={styles.button} onClick={addToCart}>Add to Cart</button>  
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '40px 20px',
    fontFamily: 'sans-serif',
    backgroundColor: '#f9f9f9',
    textAlign: 'center',
  },
  heading: {
    fontSize: '28px',
    marginBottom: '30px',
    color: '#333',
  },
  grid: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '25px',
  },
  card: {
    backgroundColor: 'white',
    border: '1px solid #eee',
    borderRadius: '10px',
    padding: '20px',
    width: '220px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  productImg: {
    fontSize: '60px',
    marginBottom: '15px',
  },
  productName: {
    fontSize: '18px',
    margin: '10px 0 5px 0',
    color: '#444',
  },
  productPrice: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: '15px',
  },
  button: {
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    padding: '10px 15px',
    cursor: 'pointer',
    fontWeight: 'bold',
    width: '100%',
  },
};

export default Products;