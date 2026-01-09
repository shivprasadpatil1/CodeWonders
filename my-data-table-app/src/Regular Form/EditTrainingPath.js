import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
const EditTrainingPath = () => {
  const { id } = useParams(); // Extract the training path ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    trainingpathtitle: "",
    trainingpathid: "",
    trainingpathduration: "",
    trainingpathschedule: "",
    trainingpathfees: "",
    trainingpathrevisionid: "",
    trainingpathrevisiondate: "",
  });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false); // To handle loading state during fetch
  useEffect(() => {
    fetchTrainingPathDetails();
  }, []);
  // Fetch existing training path details by ID
  const fetchTrainingPathDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/training-path/get/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch training path details. Status: ${response.status}`);
      }
      const data = await response.json();
      setFormData({
        trainingpathtitle: data.trainingpathtitle,
        trainingpathid: data.trainingpathid,
        trainingpathduration: data.trainingpathduration,
        trainingpathschedule: data.trainingpathschedule,
        trainingpathfees: data.trainingpathfees,
        trainingpathrevisionid: data.trainingpathrevisionid,
        trainingpathrevisiondate: data.trainingpathrevisiondate,
      });
    } catch (err) {
      setError(`An error occurred while fetching training path details: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { trainingpathtitle, trainingpathid, trainingpathduration, trainingpathschedule, trainingpathfees, trainingpathrevisionid, trainingpathrevisiondate } = formData;
    if (!trainingpathtitle || !trainingpathid || !trainingpathduration || !trainingpathschedule || !trainingpathfees || !trainingpathrevisionid || !trainingpathrevisiondate) {
      setError("All fields are required.");
      return;
    }
    try {
      const response = await fetch(`/api/training-path/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccessMessage("Training path updated successfully!");
        setTimeout(() => navigate("/TrainingPathTable"), 1500);
      } else {
        setError(data.message || "Failed to update training path.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    }
  };
  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow-lg p-4 rounded-4" style={{ maxWidth: '700px', width: '100%' }}>
        <h2 className="text-center mb-4 text-primary">Edit Training Path</h2>
        {/* Success and Error Messages */}
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="alert alert-success" role="alert">
            {successMessage}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {[
            { label: "Training Path Title", name: "trainingpathtitle", type: "text" },
            { label: "Training Path ID", name: "trainingpathid", type: "text" },
            { label: "Training Path Duration", name: "trainingpathduration", type: "text" },
            { label: "Training Path Schedule", name: "trainingpathschedule", type: "text" },
            { label: "Training Path Fees", name: "trainingpathfees", type: "number" },
            { label: "Training Path Revision ID", name: "trainingpathrevisionid", type: "text" },
            { label: "Training Path Revision Date", name: "trainingpathrevisiondate", type: "date" },
          ].map((field, index) => (
            <div className="mb-3 row" key={index}>
              <label htmlFor={field.name} className="col-sm-4 col-form-label font-weight-bold">
                {field.label}:
              </label>
              <div className="col-sm-8">
                <input
                  type={field.type}
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  id={field.name}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          ))}
          <div className="d-flex justify-content-center mt-4">
            <button type="submit" className="btn btn-primary px-4 py-2">
              Update Training Path
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default EditTrainingPath;