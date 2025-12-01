const PlaceholderPage = ({ title }: { title: string }) => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-body">
        <p>This page is under construction...</p>
      </div>
    </div>
  );
};
export default PlaceholderPage;
