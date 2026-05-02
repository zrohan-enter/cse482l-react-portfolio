function ProjectCard({ title, description, technology, onRemove }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <span>{technology}</span>
      <button className="removeBtn" onClick={onRemove}>
        Remove
      </button>
    </div>
  );
}
export default ProjectCard;
