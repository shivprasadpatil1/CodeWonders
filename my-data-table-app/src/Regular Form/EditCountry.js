import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
const EditCountry = () => {
  const { id } = useParams(); // Extract the country ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    countryname: "",
    countryisocode: "",
    countrycode: "",
  });
  const [originalCountryName, setOriginalCountryName] = useState(""); // State to store original country name
  const [countryNameSuggestions, setCountryNameSuggestions] = useState([]);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false); // To handle loading state during fetch
  useEffect(() => {
    fetchCountryDetails();
    fetchCountryList(); // Fetch the country list for suggestions
  }, []);
  // Fetch existing country details by ID
  const fetchCountryDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/country/get/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch country details. Status: ${response.status}`);
      }
      const data = await response.json();
      setFormData({
        countryname: data.countryname,
        countryisocode: data.countryisocode,
        countrycode: data.countrycode,
      });
      setOriginalCountryName(data.countryname); // Store the original country name
    } catch (err) {
      setError(`An error occurred while fetching country details: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  // Fetch country list for suggestions
  const fetchCountryList = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/country/get");
      if (!response.ok) {
        throw new Error(`Failed to fetch country list. Status: ${response.status}`);
      }
      const data = await response.json();
      setCountries(data);
    } catch (err) {
      setError(`An error occurred while fetching countries for suggestions: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  // Fetch country name suggestions
  const fetchCountryNameSuggestions = (value) => {
    if (value.trim() === "") {
      setCountryNameSuggestions([]);
      return;
    }
    // Filter countries based on input
    const filteredSuggestions = countries.filter((country) =>
      country.countryname.toLowerCase().includes(value.toLowerCase())
    );
    setCountryNameSuggestions(filteredSuggestions);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
  
    setFormData({ ...formData, [name]: value });
  
    if (name === "countryname") {
      // Fetch country name suggestions while typing
      fetchCountryNameSuggestions(value);
  
      // Immediate error for country name (check if it already exists)
      if (isCountryExisting(value)) {
        setError("This country already exists.");
      } else {
        setError(""); // Clear error if country name is valid
      }
    }
  
    if (name === "countrycode") {
      // Immediate error for country code (must start with '+' and be numbers)
      const trimmedValue = value.trim();
      const countryCodeValid = /^[+][0-9]{1,4}$/.test(trimmedValue);
      if (!countryCodeValid && trimmedValue !== "") {
        setError("Country code must start with '+' and contain only numbers.");
      } else {
        setError(""); // Clear error if valid
      }
    }
  };
  
  // Handle suggestion click (pass only country name)
  const handleSuggestionClick = (countryname) => {
    setFormData({ ...formData, countryname });
    setCountryNameSuggestions([]); // Clear suggestions
  };
  // Check if the country already exists
  const isCountryExisting = (countryname) => {
    return countries.some(
      (country) => country.countryname.toLowerCase() === countryname.toLowerCase()
    );
  };
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { countryname, countryisocode, countrycode } = formData;
    if (!countryname || !countryisocode || !countrycode) {
      setError("All fields are required.");
      return;
    }
    // Skip duplicate check if the country name hasn't changed
    if (formData.countryname !== originalCountryName) {
      if (isCountryExisting(countryname)) {
        setError("This country already exists.");
        return;
      }
      setError("")
    }
    try {
      const response = await fetch(`/api/country/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccessMessage("Country updated successfully!");
        setTimeout(() => navigate("/country-table"), 1500);
      } else {
        setError(data.message || "Failed to update country.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-6">
        <div className="card shadow-lg p-5 rounded-4" style={{ backgroundColor: "#F9F9F9" }}>
          <h2 className="text-center mb-4 font-weight-bold text-primary">Edit Country</h2>
          {error && !error.includes("Country code") && (
            <div className="alert alert-danger py-2 text-center font-weight-medium w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
              {error}
            </div>
          )}
          {successMessage && (
            <div className="alert alert-success py-2 text-center font-weight-medium w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
              {successMessage}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            {/* Country Name Input */}
            <div className="mb-3 w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
              <label htmlFor="countryname" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                Country Name:
              </label>
              <input
                type="text"
                id="countryname"
                name="countryname"
                value={formData.countryname}
                onChange={handleChange}
                className="form-control form-control-lg rounded-3 shadow-sm"
                placeholder="Enter country name"
                required
              />
              {countryNameSuggestions.length > 0 && (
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
                  {countryNameSuggestions.map((suggestion) => (
                    <li
                      key={suggestion.id}
                      onClick={() => handleSuggestionClick(suggestion.countryname)}
                      className="p-2 cursor-pointer"
                      style={{ transition: "background-color 0.3s" }}
                    >
                      {suggestion.countryname}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {/* ISO Input */}
            <div className="mb-3 w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
              <label htmlFor="countryisocode" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                ISO Code:
              </label>
              <input
                type="text"
                id="countryisocode"
                name="countryisocode"
                value={formData.countryisocode}
                onChange={handleChange}
                className="form-control form-control-lg rounded-3 shadow-sm"
                placeholder="Enter ISO code"
                required
              />
            </div>
            {/* Country Code Input */}
            <div className="mb-3 w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
              <label htmlFor="countrycode" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                Country Code:
              </label>
              <input
                type="text"
                id="countrycode"
                name="countrycode"
                value={formData.countrycode}
                onChange={handleChange}
                className="form-control form-control-lg rounded-3 shadow-sm"
                placeholder="Enter country code"
                required
              />
              {/* Error message for country code */}
              {error && error.includes("Country code") && (
                <div className="alert alert-danger py-2 text-center font-weight-medium w-100" style={{ maxWidth: "400px", margin: "10px auto", backgroundColor: "#F8D7DA", color: "#721C24" }}>
                  {error}
                </div>
              )}
            </div>
            {/* Submit Button */}
            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm mt-4"
                style={{ maxWidth: "200px" }}
                disabled={loading || !formData.countryname || !formData.countryisocode || !formData.countrycode || error}
              >
                {loading ? "Updating..." : "Update Country"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default EditCountry;



