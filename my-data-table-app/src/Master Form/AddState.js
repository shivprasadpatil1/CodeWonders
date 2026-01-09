import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const AddState = () => {
  const [states, setStates] = useState([]);
  const [countries, setCountries] = useState([]);
  const [formData, setFormData] = useState({
    countryname: "",
    statename: "",
    countryid: "",
  });
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState(""); // Error state
  const [loading, setLoading] = useState(false); // Loading state
  const [isFocused, setIsFocused] = useState(false); // Focus state to control suggestion visibility
  const navigate = useNavigate();
  
  const suggestionsRef = useRef();

  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/country/get");
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  useEffect(() => {
    const fetchStates = async () => {
      if (formData.countryname) {
        const selectedCountry = countries.find(
          (country) => country.countryname === formData.countryname
        );
        if (selectedCountry) {
          try {
            const response = await fetch(
              `/api/state/country/${selectedCountry.id}`
            );
            const data = await response.json();
            setStates(data);
          } catch (error) {
            console.error("Error fetching states:", error);
          }
        }
      }
    };
    fetchStates();
  }, [formData.countryname, countries]);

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
      return updatedData;
    });

    if (name === "statename" && value) {
      const filteredSuggestions = states.filter((state) =>
        state.statename.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }

    // Check if state already exists in the list (during typing)
    const stateExists = states.some(
      (state) => state.statename.toLowerCase() === value.toLowerCase()
    );
    if (stateExists) {
      setError("This state already exists.");
    } else {
      setError("");
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, statename: suggestion.statename });
    setSuggestions([]);
    // Keep the error even after selecting the suggestion if the state exists
    const stateExists = states.some(
      (state) => state.statename.toLowerCase() === suggestion.statename.toLowerCase()
    );
    if (stateExists) {
      setError("This state already exists.");
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { countryname, statename, countryid } = formData;

    // Validation: Check if both fields are filled
    if (!countryname || !statename || !countryid) {
      setError("Both fields are required.");
      setTimeout(() => setError(""), 3000); // Clear error after 3 seconds
      return;
    }

    // Validation: Check if state already exists before submitting
    const stateExists = states.some(
      (state) => state.statename.toLowerCase() === statename.toLowerCase()
    );

    if (stateExists) {
      setError("State already exists in this country.");
      setTimeout(() => setError(""), 3000); // Clear error after 3 seconds
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/state/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          countryid,
          statename,
        }),
      });
      if (!response.ok) {
        throw new Error("Error adding state");
      }
      const newState = await response.json();
      setStates([...states, newState]);
      setFormData({ countryname: "", statename: "", countryid: "" });
      setMessage("State added successfully!");
      setTimeout(() => {
        navigate("/StateTable");
      }, 1500); // Clear success message after 3 seconds
    } catch (error) {
      console.error("Error adding state:", error);
      setError("Failed to add state. Please try again later.");
      setTimeout(() => setError("") , 3000); // Clear error after 3 seconds
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-4">
        <div className="card shadow-lg p-5 rounded-4" style={{ backgroundColor: "#F9F9F9" }}>
          <h2 className="text-center mb-4 font-weight-bold text-primary">Add State</h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              {/* Country Input */}
              <div className="mb-3 w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <label htmlFor="countryInput" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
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
              {/* State Input */}
              <div className="mb-4 position-relative w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <label htmlFor="stateInput" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                  State:
                </label>
                <input
                  type="text"
                  id="stateInput"
                  name="statename"
                  className={`form-control ${
                    error ? "is-invalid" : ""
                  } form-control-lg rounded-3 shadow-sm`}
                  placeholder="Enter state name"
                  value={formData.statename}
                  onChange={handleChange}
                  onFocus={handleFocus}   // Track focus
                  onBlur={handleBlur}     // Track blur (losing focus)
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

              {/* Display error and message */}
              {error && <div className="text-danger mt-2 text-center">{error}</div>}
              {message && <div className="alert alert-success text-center d-flex justify-content-center">{message}</div>}

              <div className="d-flex justify-content-center mt-5">
                <button className="btn btn-primary px-4" type="submit" disabled={loading || error ? true : false || !formData.countryname || !formData.statename} >
                  {loading ? "Loading..." : "Add State"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddState;
