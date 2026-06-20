import React from 'react';

const Testimonials = () => {
  const reviews = [
    { id: 1, name: 'Alex M.', text: 'Fast shipping and the wireless headphones sound amazing! ⭐⭐⭐⭐⭐' },
    { id: 2, name: 'Sarah K.', text: 'The smart watch completely exceeded my expectations. High quality.', img: '⭐⭐⭐⭐⭐' },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>What Our Customers Say</h2>
      <div style={styles.grid}>
        {reviews.map((review) => (
          <div key={review.id} style={styles.card}>
            <p style={styles.text}>"{review.text}"</p>
            <h4 style={styles.author}>- {review.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    fontFamily: 'sans-serif',
  },
  heading: {
    fontSize: '24px',
    marginBottom: '25px',
    color: '#333',
  },
  grid: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: '#f9f9f9',
    border: '1px solid #eee',
    borderRadius: '8px',
    padding: '20px',
    width: '280px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
  },
  text: {
    fontStyle: 'italic',
    color: '#555',
    margin: '0 0 10px 0',
    lineHeight: '1.4',
  },
  author: {
    margin: 0,
    color: '#0070f3',
    fontSize: '14px',
  },
};

export default Testimonials;