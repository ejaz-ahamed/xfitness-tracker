import { IoCloseCircleOutline } from "react-icons/io5";
import { MdOutlineModeEdit } from "react-icons/md";

function RecentStats({ records, onEdit, onDelete }) {
  // Newest date first; for the same date, the most recently added first.
  const sorted = records
    .map((r, i) => ({ r, i }))
    .sort((a, b) => b.r.date.localeCompare(a.r.date) || b.i - a.i)
    .map(({ r }) => r);

  return (
    <div className="recent">
      <h2 className="section-title">Recent Health Statistics</h2>
      {sorted.length === 0 ? (
        <p className="muted">No Progress to show</p>
      ) : (
        <ul className="recent__list">
          {sorted.map((record) => (
            <li key={record.id} className="recent__item">
              <div className="recent__info">
                <p className="recent__desc">{record.description}</p>
                <p className="recent__cal">
                  <span>Calories Intake = {record.calorieIntake}</span>
                  <span>Calories Burned = {record.calorieBurned}</span>
                </p>
              </div>
              <div className="recent__actions">
                <span className="recent__date">{record.date}</span>
                <button
                  type="button"
                  className="icon-btn icon-btn--delete"
                  onClick={() => onDelete(record.id)}
                  aria-label={`Delete record for ${record.date}`}
                  title="Delete"
                >
                  <IoCloseCircleOutline />
                </button>
                <button
                  type="button"
                  className="icon-btn icon-btn--edit"
                  onClick={() => onEdit(record)}
                  aria-label={`Edit record for ${record.date}`}
                  title="Edit"
                >
                  <MdOutlineModeEdit />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RecentStats;
