
function CompareCard({ title, mission1, mission2, field }) {
  return (
    <div className="compare-card">
      <h3>{title}</h3>

      <div className="compare-row">
        <div className="compare-value">
          {mission1[field]}
        </div>

        <div className="compare-value">
          {mission2[field]}
        </div>
      </div>
    </div>
  );
}

export default CompareCard;

