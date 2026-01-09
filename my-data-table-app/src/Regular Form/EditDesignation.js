import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditDesignation = () => {
  const { id } = useParams(); // Extract the designation ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    designationname: "",
    designationcode: "",
  });
  const [originalDesignationName, setOriginalDesignationName] = useState(""); // State to store original designation name
  const [designationNameSuggestions, setDesignationNameSuggestions] = useState(
    []
  );
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [designations, setDesignations] = useState([]);
  const [loading, setLoading] = useState(false); // To handle loading state during fetch
  const [isFocused, setIsFocused] = useState(false); // focus state to control suggestion visibility

  useEffect(() => {
    fetchDesignationDetails();
    fetchDesignationList(); // Fetch the designation list for suggestions
  }, []);

  // Fetch existing designation details by ID
  const fetchDesignationDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/designation/getbyid/${id}`);
      if (!response.ok) {
        throw new Error(
          `Failed to fetch designation details. Status: ${response.status}`
        );
      }
      const data = await response.json();
      setFormData({
        designationname: data.designationname,
        designationcode: data.designationcode,
      });
      setOriginalDesignationName(data.designationname); // Store the original designation name
    } catch (err) {
      setError(
        `An error occurred while fetching designation details: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch designation list for suggestions
  const fetchDesignationList = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/designation/get");
      if (!response.ok) {
        throw new Error(
          `Failed to fetch designation list. Status: ${response.status}`
        );
      }
      const data = await response.json();
      setDesignations(data);
    } catch (err) {
      setError(
        `An error occurred while fetching designations for suggestions: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch designation name suggestions
  const fetchDesignationNameSuggestions = (value) => {
    if (value.trim() === "") {
      setDesignationNameSuggestions([]);
      return;
    }
    // Filter designations based on input
    const filteredSuggestions = designations.filter((designation) =>
      designation.designationname.toLowerCase().includes(value.toLowerCase())
    );
    setDesignationNameSuggestions(filteredSuggestions);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "designationname") {
      fetchDesignationNameSuggestions(value);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  // Handle suggestion click (pass only designation name)
  const handleSuggestionClick = (designationname) => {
    setFormData({ ...formData, designationname });
    setDesignationNameSuggestions([]); // Clear suggestions
  };

  // Check if the designation already exists
  const isDesignationExisting = (designationname) => {
    return designations.some(
      (designation) =>
        designation.designationname.toLowerCase() ===
        designationname.toLowerCase()
    );
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { designationname } = formData;
    if (!designationname) {
      setError("All fields are required.");
      return;
    }
    // Skip duplicate check if the designation name hasn't changed
    if (formData.designationname !== originalDesignationName) {
      if (isDesignationExisting(designationname)) {
        setError("This designation already exists.");
        return;
      }
    }

    try {
      const response = await fetch(`/api/designation/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccessMessage("Designation updated successfully!");
        setTimeout(() => navigate("/designation-table"), 1500);
      } else {
        setError(data.message || "Failed to update designation.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-6">
        <div
          className="card shadow-lg p-5 rounded-4"
          style={{ backgroundColor: "#F9F9F9" }}
        >
          <h2 className="text-center mb-4 font-weight-bold text-primary">
            Edit Designation
          </h2>
          {error && !error.includes("Designation code") && (
            <div
              className="alert alert-danger py-2 text-center font-weight-medium w-100"
              style={{ maxWidth: "400px", margin: "0 auto" }}
            >
              {error}
            </div>
          )}
          {successMessage && (
            <div
              className="alert alert-success py-2 text-center font-weight-medium w-100"
              style={{ maxWidth: "400px", margin: "0 auto" }}
            >
              {successMessage}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            {/* Designation Name Input */}
            <div
              className="mb-3 w-100"
              style={{ maxWidth: "400px", margin: "0 auto" }}
            >
              <label
                htmlFor="designationname"
                className="form-label font-weight-medium"
                style={{ fontSize: "14px", fontWeight: "600" }}
              >
                Designation Name:
              </label>
              <input
                type="text"
                id="designationname"
                name="designationname"
                value={formData.designationname}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="form-control form-control-lg rounded-3 shadow-sm"
                placeholder="Enter designation name"
                required
              />
              {isFocused && designationNameSuggestions.length > 0 && (
                <ul
                  className="list-unstyled border rounded shadow-lg my-2"
                  style={{
                    position: "absolute",
                    backgroundColor: "white",
                    width: "100%",
                    maxHeight: "200px",
                    overflowY: "auto",
                    zIndex: "100",
                    border: "1px solid #ccc",
                  }}
                >
                  {designationNameSuggestions.map((suggestion) => (
                    <li
                      key={suggestion.id}
                      onClick={() =>
                        handleSuggestionClick(suggestion.designationname)
                      }
                      className="p-2 cursor-pointer"
                      style={{ transition: "background-color 0.3s" }}
                    >
                      {suggestion.designationname}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Submit Button */}
            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm mt-4"
                style={{ maxWidth: "200px" }}
                disabled={loading || !formData.designationname || error}
              >
                {loading ? "Updating..." : "Update Designation"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditDesignation;
