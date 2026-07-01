// ProjectCard.js// Inside src/projects.jsx

const Projects = () => {
  return <div>...</div>;
};

export default Projects; // Add this line
const ProjectCard = ({ title, description, link }) => (
  <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
    <h3>{title}</h3>
    <p>{description}</p>
    <a href={link} target="_blank" rel="noopener noreferrer">View on GitHub</a>
  </div>
);

// In your main App.js
const projects = [
  { title: "Project 1", description: "A cool React app", link: "https://github.com/yourusername/project1" },
  // add more here
];