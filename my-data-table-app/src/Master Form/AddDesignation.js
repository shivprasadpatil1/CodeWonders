import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddDesignation = () => {
  const [formData, setFormData] = useState({
    designationname: "",
  });

  const [designations, setDesignations] = useState([]); // list of designations from backend
  const [suggestions, setSuggestions] = useState([]); // suggestion based on input
  const [error, setError] = useState(""); // to display error if designation already exists
  const [formError, setFormError] = useState(""); // form error for empty fields
  const [loading, setLoading] = useState(false); // handle loading state during fetch
  const [successMessage, setSuccessMessage] = useState(""); // message after successfully adding
  const [isFocused, setIsFocused] = useState(false); // focus state to control suggestion visibility
  const navigate = useNavigate(); // navigate using useNavigate hook

  // Fetch designations from the backend
  useEffect(() => {
    const fetchDesignations = async () => {
      setLoading(true); // start loading
      try {
        const response = await fetch("http://localhost:3000/api/designation/get"); // backend URL
        const data = await response.json(); // store fetched data in "data" variable
        setDesignations(data); // store fetched designations
      } catch (error) {
        console.error("Error fetching designations:", error);
      } finally {
        setLoading(false); // end loading
      }
    };
    fetchDesignations();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Trimming spaces for validation and suggestions
    const trimmedValue = value.trim();

    if (name === "designationname" && trimmedValue) {
      const filteredSuggestions = designations.filter((designation) =>
        designation.designationname
          .toLowerCase()
          .includes(trimmedValue.toLowerCase())
      );
      setSuggestions(filteredSuggestions); // Update suggestions
    } else {
      setSuggestions([]);
    }

    // Duplicate designation validation
    if (name === "designationname") {
      const designationExists = designations.some(
        (designation) =>
          designation.designationname.toLowerCase().trim() ===
          trimmedValue.toLowerCase().trim()
      );
      if (designationExists) {
        setError("This designation is already added.");
      } else {
        setError(""); // clear error if valid
      }
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, designationname: suggestion.designationname });
    setSuggestions([]); // clear suggestions after selection

    // Check if the selected designation already exists
    const designationExists = designations.some(
      (designation) =>
        designation.designationname.toLowerCase() ===
        suggestion.designationname.toLowerCase()
    );
    if (designationExists) {
      setError("This designation already exists.");
    } else {
      setError(""); // clear error if designation doesn't exist
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleAddDesignation = async (e) => {
    e.preventDefault(); // prevent default form submission behavior

    const { designationname } = formData;

    // Validate required field
    if (!designationname) {
      setFormError("Designation Name is required.");
      return;
    }

    // Clear form error if validation passes
    setFormError("");

    // Check for duplicates in the designation list
    const designationExists = designations.some(
      (designation) =>
        designation.designationname.toLowerCase() ===
        designationname.toLowerCase()
    );
    if (designationExists) {
      setError("This designation already exists.");
      return;
    }

    // Clear error if no duplicates found
    setError("");

    // Add to the list of designations locally
    const newDesignation = { designationname };
    setDesignations([...designations, newDesignation]);

    // Send the new designation to the backend
    try {
      const response = await fetch("http://localhost:3000/api/designation/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newDesignation),
      });

      const data = await response.json();
      setSuccessMessage("Designation Added Successfully!");

      console.log("Added Designation:", data);

      // Reset the form and clear errors if successful
      clearForm();

      // Navigate to the data table page after a short delay to show the success message
      setTimeout(() => {
        navigate("/DesignationTable");
      }, 1500); // 1.5 seconds delay for the success message to be visible
    } catch (error) {
      console.error("Error adding designation:", error);
    }
  };

  const clearForm = () => {
    setFormData({ designationname: "" });
    setSuggestions([]); // clear the suggestion list
    setError(""); // clear any error message
  };

  return (
    <div>
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="col-12 col-md-4">
          <div
            className="card shadow-lg p-5 rounded-4"
            style={{ backgroundColor: "#f9f9f9" }}
          >
            <h2 className="text-center mb-4  text-primary">Add Designation</h2>
            <form onSubmit={handleAddDesignation}>
              <div className="w-100">
                {/* Designation Input */}
                <div
                  className="mb-3 w-100 align-items-start"
                  style={{ maxWidth: "400px", margin: "0 auto" }}
                >
                  <label
                    htmlFor="designationInput"
                    className="form-label "
                    style={{
                      // fontSize: "18px",
                      // fontWeight: "600",
                      marginLeft: "50px",
                    }}
                  >
                    Designation:
                  </label>

                  {/* Centered Input */}
                  <div className="d-flex justify-content-center">
                    <input
                      type="text"
                      id="designationInput"
                      className="form-control form-control-lg rounded-3 shadow-sm"
                      style={{ width: "75%", maxWidth: "400px" }} // Adjust width if needed
                      placeholder="Enter designation name"
                      value={formData.designationname}
                      onChange={handleChange}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                      name="designationname"
                      required
                    />
                  </div>

                  {isFocused && suggestions.length > 0 && (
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
                      {suggestions.map((suggestion) => (
                        <li
                          key={suggestion.id}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="p-2 cursor-pointer"
                          style={{
                            transition: "background-color 0.3s",
                          }}
                        >
                          {suggestion.designationname}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {error && (
                  <div className="text-danger mt-2 text-center">{error}</div>
                )}
                {successMessage && (
                  <div className="alert alert-success text-center">
                    {successMessage}
                  </div>
                )}
                {formError && (
                  <p className="text-danger mt-2 text-center">{formError}</p>
                )}

                <div className="d-flex justify-content-center mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={error ? true : false || !formData.designationname}
                  >
                    {loading ? "Adding..." : "Add Designation"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDesignation;
