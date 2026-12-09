import { useEffect, useState } from "react";
import { useSnackbar } from "notistack";
import Header from "./components/Header";
import HealthForm from "./components/HealthForm";
import WeeklyTrends from "./components/WeeklyTrends";
import RecentStats from "./components/RecentStats";
import OverallData from "./components/OverallData";
import "./App.css";

export const STORAGE_KEY = "healthAndFitness";

const emptyForm = {
  date: "",
  calorieIntake: "",
  calorieBurned: "",
  description: "",
};

function App() {
  const { enqueueSnackbar } = useSnackbar();

  const [records, setRecords] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [formValues, setFormValues] = useState(emptyForm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState("add"); // "add" | "edit"
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Load saved records once on mount.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) setRecords(saved);
    } catch {
      // Corrupt or missing data: start with an empty list.
    }
    setIsLoaded(true);
  }, []);

  // Save whenever records change (only after the initial load, so an empty
  // initial state never overwrites what is stored).
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records, isLoaded]);

  const openAddForm = () => {
    setMode("add");
    setSelectedRecord(null);
    setFormValues(emptyForm);
    setIsModalOpen(true);
  };

  const openEditForm = (record) => {
    setMode("edit");
    setSelectedRecord(record);
    setFormValues({
      date: record.date,
      calorieIntake: String(record.calorieIntake),
      calorieBurned: String(record.calorieBurned),
      description: record.description,
    });
    setIsModalOpen(true);
  };

  const closeForm = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
    setFormValues(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = ({ date, calorieIntake, calorieBurned, description }) => {
    if (!date) return "Please select a date.";
    if (calorieIntake === "" || Number.isNaN(Number(calorieIntake)))
      return "Please enter today's calorie intake.";
    if (calorieBurned === "" || Number.isNaN(Number(calorieBurned)))
      return "Please enter today's calories burned.";
    if (Number(calorieIntake) < 0 || Number(calorieBurned) < 0)
      return "Calories cannot be negative.";
    if (!description.trim()) return "Please enter a short description.";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validate(formValues);
    if (error) {
      enqueueSnackbar(error, { variant: "warning" });
      return;
    }

    const values = {
      date: formValues.date,
      calorieIntake: Number(formValues.calorieIntake),
      calorieBurned: Number(formValues.calorieBurned),
      description: formValues.description.trim(),
    };

    if (mode === "edit" && selectedRecord) {
      setRecords((prev) =>
        prev.map((r) => (r.id === selectedRecord.id ? { ...r, ...values } : r))
      );
      enqueueSnackbar("Record updated", { variant: "success" });
    } else {
      const newRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        ...values,
      };
      setRecords((prev) => [...prev, newRecord]);
      enqueueSnackbar("Record added", { variant: "success" });
    }
    closeForm();
  };

  const handleDelete = (id) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
    enqueueSnackbar("Record deleted", { variant: "info" });
  };

  return (
    <div className="app">
      <Header />

      <section className="top-panel">
        <div className="update-card">
          <h2 className="update-card__title">Update Today&apos;s Data</h2>
          <button type="button" className="add-btn" onClick={openAddForm}>
            + Add data
          </button>
        </div>
        <WeeklyTrends records={records} />
      </section>

      <section className="bottom-panel">
        <RecentStats
          records={records}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
        <OverallData records={records} />
      </section>

      <HealthForm
        isOpen={isModalOpen}
        mode={mode}
        values={formValues}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={closeForm}
      />
    </div>
  );
}

export default App;
