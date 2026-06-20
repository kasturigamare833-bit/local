import React from 'react';

const Categories = () => {
  const categoryList = [
    { id: 1, name: 'Electronics 🔌' },
    { id: 2, name: 'Fashion 👟' },
    { id: 3, name: 'Accessories ⌚' },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Shop by Category</h2>
      <div style={styles.list}>
        {categoryList.map((cat) => (
          <div key={cat.id} style={styles.chip}>
            {cat.name}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px 20px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    fontFamily: 'sans-serif',
  },
  heading: {
    fontSize: '24px',
    marginBottom: '20px',
    color: '#333',
  },
  list: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#f0f0f0',
    color: '#333',
    padding: '10px 25px',
    borderRadius: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
    border: '1px solid #ddd',
  },
};

export default Categories;