import Modal from "react-modal";

if (typeof document !== "undefined" && document.getElementById("root")) {
  Modal.setAppElement("#root");
}

const ADD_TITLE = "How Much Net Calories did you take Today?";
const EDIT_TITLE = "Let's see what you want to change!";

function HealthForm({ isOpen, mode, values, onChange, onSubmit, onCancel }) {
  const isEdit = mode === "edit";

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onCancel}
      contentLabel={isEdit ? EDIT_TITLE : ADD_TITLE}
      className="modal"
      overlayClassName="modal-overlay"
    >
      <form
        className={`health-form ${isEdit ? "health-form--edit" : ""}`}
        onSubmit={onSubmit}
        noValidate
      >
        <h2 className="health-form__title">{isEdit ? EDIT_TITLE : ADD_TITLE}</h2>

        <div className="field">
          <label htmlFor="date">Date:</label>
          <input
            id="date"
            name="date"
            type="date"
            value={values.date}
            onChange={onChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="calorieIntake">Calorie Intake:</label>
          <input
            id="calorieIntake"
            name="calorieIntake"
            type="number"
            min="0"
            placeholder="Enter Today's Calorie Intake"
            value={values.calorieIntake}
            onChange={onChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="calorieBurned">Calorie Burned:</label>
          <input
            id="calorieBurned"
            name="calorieBurned"
            type="number"
            min="0"
            placeholder="Enter Today's Calorie Burned"
            value={values.calorieBurned}
            onChange={onChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="description">Short Description:</label>
          <input
            id="description"
            name="description"
            type="text"
            placeholder="Enter a short description"
            value={values.description}
            onChange={onChange}
            required
          />
        </div>

        <button type="submit" className="form-btn form-btn--submit">
          Submit
        </button>
        <button type="button" className="form-btn form-btn--cancel" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </Modal>
  );
}

export default HealthForm;
