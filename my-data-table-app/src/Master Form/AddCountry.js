import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddCountry = () => {
  const [formData, setFormData] = useState({
    countryname: "",
    countryisocode: "",
    countrycode: "",
  });

  const [countries, setCountries] = useState([]); // List of countries from the backend
  const [suggestions, setSuggestions] = useState([]); // Suggestions based on input
  const [error, setError] = useState(""); // To display error if country already exists
  const [formError, setFormError] = useState(""); // Form error for empty fields
  const [loading, setLoading] = useState(false); // To handle loading state during fetch
  const [successMessage, setSuccessMessage] = useState("");
  const [isFocused, setIsFocused] = useState(false); // Focus state to control suggestion visibility
  const navigate = useNavigate(); // Define navigate using useNavigate hook

  // Fetch countries from the backend
  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true); // Start loading
      try {
        const response = await fetch("/api/country/get");
        const data = await response.json();
        setCountries(data); // Store fetched countries
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setLoading(false); // End loading
      }
    };
    fetchCountries();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Trimming spaces for validation and suggestions
    const trimmedValue = value.trim();

    if (name === "countryname" && trimmedValue) {
      const filteredSuggestions = countries.filter((country) =>
        country.countryname.toLowerCase().includes(trimmedValue.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }

    // Duplicate country validation
    if (name === "countryname") {
      const countryExists = countries.some(
        (country) =>
          country.countryname.toLowerCase().trim() ===
          trimmedValue.toLowerCase().trim()
      );
      if (countryExists) {
        setError("This country is already added.");
      } else {
        setError(""); // Clear error if valid
      }
    }

    // ISO Code validation
    if (name === "countryisocode") {
      const isoValid = /^[A-Za-z]{2,3}$/.test(trimmedValue);
      if (!isoValid) {
        setError("ISO code must be 2 or 3 letters.");
      } else {
        setError("");
      }
    }

    // Country Code validation
    if (name === "countrycode") {
      const countryCodeValid = /^[+][0-9]{1,4}$/.test(trimmedValue);
      if (!countryCodeValid) {
        setError("Country code must start with '+' and contain only numbers.");
      } else {
        setError("");
      }
    }

    // ISO code validation
    if (name === "countryisocode") {
      const isoCodeValid = /^[A-Z]{2,3}$/.test(trimmedValue);
      if (!isoCodeValid) {
        setError("ISO code must be 2 or 3 uppercase letters.");
      } else {
        // Check if ISO code is valid (e.g., 'IN' for India, 'US' for the United States)
        const isoExists = countries.some(
          (country) => country.countryisocode === trimmedValue
        );
        if (isoExists) {
          setError("ISO code already exists for another country.");
        } else {
          setError(""); // Clear error if valid
        }
      }
    }

    if (name === "countrycode" && trimmedValue) {
      const countryCodeExists = countries.some(
        (country) => country.countrycode === trimmedValue
      );
      if (countryCodeExists) {
        setError("Country code already exists for another country.");
      }
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, countryname: suggestion.countryname });
    setSuggestions([]); // Clear suggestions after selection

    // Check if the selected country already exists
    const countryExists = countries.some(
      (country) =>
        country.countryname.toLowerCase() ===
        suggestion.countryname.toLowerCase()
    );
    if (countryExists) {
      setError("This country is already added.");
    } else {
      setError(""); // Clear error if country doesn't exist
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };
  const handleAddCountry = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    const { countryname, countryisocode, countrycode } = formData;

    // Validate required fields
    if (!countryname || !countryisocode || !countrycode) {
      setFormError("All fields are required.");
      return;
    }

    // Clear form error if validation passes
    setFormError("");

    const newCountry = { countryname, countryisocode, countrycode };

    // Check for duplicates in the countries list
    const countryExists = countries.some(
      (country) =>
        country.countryname.toLowerCase() ===
        newCountry.countryname.toLowerCase()
    );
    if (countryExists) {
      setError("This country is already added.");
      return;
    }

    // Check for duplicate ISO code
    const isoExists = countries.some(
      (country) => country.countryisocode === newCountry.countryisocode
    );
    if (isoExists) {
      setError("ISO code already exists for another country.");
      return;
    }

    // Check for duplicate country code
    const countryCodeExists = countries.some(
      (country) => country.countrycode === newCountry.countrycode
    );
    if (countryCodeExists) {
      setError("Country code already exists for another country.");
      return;
    }

    // Clear error if no duplicates found
    setError("");

    // Add to the list of countries locally
    setCountries([...countries, newCountry]);

    //  send the new country to the backend
    try {
      const response = await fetch("/api/country/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCountry),
      });

      const data = await response.json();
      setSuccessMessage("Country added successfully!");

      console.log("Added country:", data);

      // Reset the form and clear errors if successful
      clearForm();
      // Navigate to the data table page after a short delay to show the success message
      setTimeout(() => {
        navigate("/country-table");
      }, 1500); // 1.5 seconds delay for the success message to be visible
    } catch (error) {
      console.error("Error adding country:", error);
    }
  };

  const clearForm = () => {
    setFormData({ countryname: "", countryisocode: "", countrycode: "" });
    setSuggestions([]); // Clear the suggestions list
    setError(""); // Clear any error message
  };

  return (
    <div>
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="col-12 col-md-4">
          <div
            className="card shadow-lg p-5 rounded-4"
            style={{ backgroundColor: "#f9f9f9" }}
          >
            <h2 className="text-center mb-4 font-weight-bold text-primary">
              Add Country
            </h2>
            <form onSubmit={handleAddCountry}>
              <div className="w-100">
                {/* Country Input */}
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
                  <input
                    type="text"
                    id="countryInput"
                    className={`form-control ${
                      error ? "is-invalid" : ""
                    } form-control-lg rounded-3 shadow-sm`}
                    placeholder="Enter country name"
                    value={formData.countryname}
                    onChange={handleChange}
                    onFocus={handleFocus} // Track focus
                    onBlur={handleBlur} // Track blur (losing focus)
                    name="countryname"
                    required
                  />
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
                          {suggestion.countryname}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* ISO Input */}
                <div
                  className="mb-3 w-100"
                  style={{ maxWidth: "400px", margin: "0 auto" }}
                >
                  <label
                    htmlFor="isoInput"
                    className="form-label font-weight-medium"
                    style={{ fontSize: "14px", fontWeight: "600" }}
                  >
                    ISO:
                  </label>
                  <input
                    type="text"
                    id="isoInput"
                    className="form-control form-control-lg rounded-3 shadow-sm"
                    placeholder="Enter ISO code"
                    value={formData.countryisocode}
                    onChange={handleChange}
                    name="countryisocode"
                    required
                  />
                </div>

                {/* Country Code Input */}
                <div
                  className="mb-3 w-100"
                  style={{ maxWidth: "400px", margin: "0 auto" }}
                >
                  <label
                    htmlFor="countrycodeInput"
                    className="form-label font-weight-medium"
                    style={{ fontSize: "14px", fontWeight: "600" }}
                  >
                    Country Code:
                  </label>
                  <input
                    type="text"
                    id="countrycodeInput"
                    className="form-control form-control-lg rounded-3 shadow-sm"
                    placeholder="Enter country code"
                    value={formData.countrycode}
                    onChange={handleChange}
                    name="countrycode"
                    required
                  />
                </div>

                {/* Error Messages */}
                {formError && (
                  <div
                    className="alert alert-danger py-2 text-center font-weight-medium w-100"
                    style={{ maxWidth: "400px", margin: "0 auto" }}
                  >
                    {formError}
                  </div>
                )}

                {error && (
                  <div className="text-danger mt-2 text-center">{error}</div>
                )}

                {successMessage && (
                  <p style={{ color: "green" }}>{successMessage}</p>
                )}

                {/* Add Button */}
                <div className="d-flex justify-content-center mt-3">
                  <button
                    className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm mt-4"
                    style={{ maxWidth: "200px" }}
                    disabled={
                      !!error ||
                      !formData.countryname ||
                      !formData.countryisocode ||
                      !formData.countrycode ||
                      loading
                    }
                  >
                    {loading ? "Adding..." : "Add Country"}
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

export default AddCountry;
