import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditState = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [formData, setFormData] = useState({
    countryname: "",
    statename: "",
    countryid: "",
  });
  const [originalStateName, setOriginalStateName] = useState("");
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");
  const [isFocused, setIsFocused] = useState(false); // Focus state to control suggestion visibility
  const suggestionsRef = useRef();

  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch countries
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("/api/country/get");
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };
    fetchCountries();
  }, []);

  // Fetch state data for editing
  useEffect(() => {
    const fetchState = async () => {
      try {
        const response = await fetch(`/api/state/get/${id}`);
        const data = await response.json();
        setFormData({
          countryname: data.country.countryname,
          statename: data.statename,
          countryid: data.country.id,
        });
        setOriginalStateName(data.statename); // Store original state name for comparison
      } catch (error) {
        console.error("Error fetching state:", error);
      }
    };
    fetchState();
  }, [id]);

  // Fetch states based on the selected country
  useEffect(() => {
    const fetchStates = async () => {
      if (formData.countryid) {
        try {
          const response = await fetch(
            `/api/state/country/${formData.countryid}`
          );
          const data = await response.json();
          setStates(data);
        } catch (error) {
          console.error("Error fetching states:", error);
        }
      }
    };
    fetchStates();
  }, [formData.countryid]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };

      if (name === "countryname") {
        const selectedCountry = countries.find(
          (country) => country.countryname === value
        );
        if (selectedCountry) {
          updatedData.countryid = selectedCountry.id;
        }
      }

      // Update original state name when the countryname changes
      if (
        name === "countryname" &&
        updatedData.countryid !== formData.countryid
      ) {
        setOriginalStateName(formData.statename);
      }
      return updatedData;
    });

    // Clear error if the user starts modifying the state name
    if (name === "statename") {
      setError("");

      // Check if the state already exists (excluding the current state being edited)
      if (stateExist(value) && value !== originalStateName) {
        setError("This state already exists.");
      } else {
        setError(""); // Clear error when state name is valid
      }
      // Filter suggestions
      if (value) {
        const filteredSuggestions = states.filter((state) =>
          state.statename.toLowerCase().includes(value.toLowerCase())
        );
        setSuggestions(filteredSuggestions);
      } else {
        setSuggestions([]);
      }
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, statename: suggestion.statename });
    // Clear suggestions and error when a suggestion is clicked
    setSuggestions([]);
    setError("");
  };

  // Check if state already exists except for the current state being edited
  const stateExist = (statename) => {
    return states.some(
      (state) =>
        state.statename.toLowerCase() === statename.toLowerCase() &&
        state.id !== id // Exclude the current state being edited
    );
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { countryid, statename } = formData;

    // Ensure state does not exist for the selected country (excluding the current state)
    if (stateExist(statename) && statename !== originalStateName) {
      setError("This state already exists.");
      return;
    }
    setError("");

    if (!countryid || !statename) {
      setMessage("Both fields are required.");
      setTimeout(() => setMessage(""), 1000); // Clear the message after 1 second
      return;
    }

    try {
      const response = await fetch(`/api/state/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          countryid,
          statename,
        }),
      });

      if (!response.ok) {
        const errorResponse = await response.json();
        setMessage(errorResponse.message || "Error updating state");
        throw new Error(errorResponse.message || "Error updating state");
      }

      const updatedState = await response.json();
      setCountries(
        countries.map((country) =>
          country.id === updatedState.id ? updatedState : country
        )
      );
      setFormData({ countryname: "", statename: "", countryid: "" });
      setMessage("State updated successfully!");
      navigate("/StateTable");
    } catch (error) {
      setMessage("Failed to update state. Please try again later.");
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
            Edit State
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              <div
                className="mb-3 w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="countryInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  Country:
                </label>
                <select
                  name="countryname"
                  value={formData.countryname}
                  onChange={handleChange}
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  required
                >
                  <option value="">Select a Country</option>
                  {countries.map((country) => (
                    <option key={country.id} value={country.countryname}>
                      {country.countryname}
                    </option>
                  ))}
                </select>
              </div>

              <div
                className="mb-4 position-relative w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="stateInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  State:
                </label>
                <input
                  type="text"
                  id="stateInput"
                  name="statename"
                  placeholder="Enter state name"
                  value={formData.statename}
                  className={`form-control form-control-lg rounded-3 shadow-sm ${
                    error ? "is-invalid" : ""
                  }`}
                  onChange={handleChange}
                  onFocus={handleFocus} // Track focus
                  onBlur={handleBlur} // Track blur (losing focus)
                  required
                />
                {isFocused && suggestions.length > 0 && (
                  <ul
                    ref={suggestionsRef}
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
                        {suggestion.statename}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {error && <div className="text text-danger">{error}</div>}
              {/* Show success or general message */}

              <div>
                {message && (
                  <p className="alert alert-success text-center mt-3">
                    {message}
                  </p>
                )}
              </div>

              <div className="d-flex justify-content-center mt-5">
                <button
                  className="btn btn-primary px-4"
                  type="submit"
                  disabled={error ? true : false || !formData.countryname || !formData.statename}
                >
                  Update State
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditState;
