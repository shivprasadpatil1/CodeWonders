import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddUniversity = () => {
  const [formData, setFormData] = useState({
    universityname: "",
    address: "",
  });
  const [universities, setUniversities] = useState([]);
  const [nameSuggestions, setNameSuggestions] = useState([]);
  const [addressSuggestions, setAddressSuggestions] = useState([]);
  const [formError, setFormError] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [focusedField, setFocusedField] = useState(null);

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUniversities = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "/api/university/get"
        );
        const data = await response.json();
        setUniversities(data);
      } catch (error) {
        console.error("Error fetching universities:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUniversities();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // If the university name is being updated
    if (name === "universityname" && value.trim()) {
      const filteredNameSuggestions = universities.filter((university) =>
        university.universityname.toLowerCase().includes(value.toLowerCase())
      );
      setNameSuggestions(filteredNameSuggestions);

      // Check if the university already exists
      const universityExists = universities.some(
        (university) =>
          university.universityname.toLowerCase().trim() === value.toLowerCase().trim()
      );
      if (universityExists) {
        setError("This University already exists.");
      } else {
        setError(""); // Clear error if university doesn't exist
      }
    } else if (name === "address" && value.trim()) {
      const filteredAddressSuggestions = universities.filter((university) =>
        university.address.toLowerCase().includes(value.toLowerCase())
      );
      setAddressSuggestions(filteredAddressSuggestions);
    } else {
      if (name === "universityname") setNameSuggestions([]);
      if (name === "address") setAddressSuggestions([]);
    }
  };

  const handleSuggestionClick = (field, suggestion) => {
    setFormData({ ...formData, [field]: suggestion[field] });
    if (field === "universityname") setNameSuggestions([]);
    if (field === "address") setAddressSuggestions([]);
    // setFormData({ ...formData, universityname: suggestion.universityname });

    const universityExists = universities.some(
      (university) =>
        university.universityname.toLowerCase() ===
        suggestion.universityname.toLowerCase().trim()
    );
    if (universityExists) {
      setError("This university already exists.");
      return;
    } else {
      setError("");
    }
  };
  const handleFocus = (field) => setFocusedField(field);
  const handleBlur = () => setTimeout(() => setFocusedField(null), 200);

  const handleAddUniversity = async (e) => {
    e.preventDefault();
    const { universityname, address } = formData;

    if (!universityname || !address) {
      setFormError("All fields are required.");
      return;
    }

    if (error) {
      setFormError("Please resolve the errors before submitting.");
      return;
    }

    setFormError("");

    const universityExists = universities.some(
      (university) =>
        university.universityname.toLowerCase().trim() ===
        universityname.toLowerCase().trim()
    );
    if (universityExists) {
      setFormError("This university already exists.");
      return;
    } else {
      setFormError("");
    }

    const newUniversity = { universityname, address };
    try {
      const response = await fetch("/api/university/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUniversity),
      });
      const data = await response.json();
      setSuccessMessage("University added successfully!");
      clearForm();
      setTimeout(() => {
        navigate("/UniversityTable");
      }, 1500);
    } catch (error) {
      console.error("Error adding university:", error);
    }
  };

  const clearForm = () => {
    setFormData({ universityname: "", address: "" });
    setNameSuggestions([]);
    setAddressSuggestions([]);
    setError("");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-4">
        <div className="card shadow-lg p-5 rounded-4 bg-light">
          <h2 className="text-center mb-4 font-weight-bold text-primary">
            Add University
          </h2>
          <form onSubmit={handleAddUniversity}>
            <div className="w-100">
              {/* University Name Input */}
              <div
                className="mb-3 w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="universityname"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  University Name:
                </label>
                <input
                  type="text"
                  id="universityname"
                  className={`form-control ${
                    error ? "is-invalid" : ""
                  } form-control-lg rounded-3 shadow-sm`}
                  placeholder="Enter university name"
                  value={formData.universityname}
                  onChange={handleChange}
                  onFocus={() => handleFocus("universityname")}
                  onBlur={handleBlur}
                  name="universityname"
                  required
                />
                {focusedField === "universityname" &&
                  nameSuggestions.length > 0 && (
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
                      {nameSuggestions.map((suggestion) => (
                        <li
                          key={suggestion.id}
                          onClick={() =>
                            handleSuggestionClick("universityname", suggestion)
                          }
                          className="p-2 cursor-pointer"
                          style={{
                            transition: "background-color 0.3s",
                          }}
                        >
                          {suggestion.universityname}
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
              {/* Address Input */}
              <div
                className="mb-3 w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="address"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  Address:
                </label>
                <input
                  type="text"
                  id="address"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  placeholder="Enter address"
                  value={formData.address}
                  onChange={handleChange}
                  onFocus={() => handleFocus("address")}
                  onBlur={handleBlur}
                  name="address"
                  required
                />
                {focusedField === "address" &&
                  addressSuggestions.length > 0 && (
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
                      {addressSuggestions.map((suggestion) => (
                        <li
                          key={suggestion.id}
                          onClick={() =>
                            handleSuggestionClick("address", suggestion)
                          }
                          className="p-2 cursor-pointer"
                        >
                          {suggestion.address}
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
              {/* Error Messages */}
              {formError && (
                <div className="text text-danger py-2 text-center ">
                  {formError}
                </div>
              )}
              {error && (
                <div className="text text-danger py-2 text-center ">
                  {error}
                </div>
              )}
              {successMessage && (
                <div className="alert alert-success text-center d-flex justify-content-center">
                  {successMessage}
                </div>
              )}
              {/* Add Button */}
              <div className="d-flex justify-content-center mt-3">
                <button
                  className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm mt-4"
                  style={{ maxWidth: "200px" }}
                  disabled={
                    !!error ||
                    !!formError ||
                    !formData.universityname ||
                    !formData.address ||
                    loading
                  }
                >
                  {loading ? "Adding..." : "Add University"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddUniversity;
