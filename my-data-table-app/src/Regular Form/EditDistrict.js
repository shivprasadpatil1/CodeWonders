import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditDistrict = () => {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [formData, setFormData] = useState({
    statename: "",
    districtname: "",
    stateid: "",
  });
  const [originalDistrictName, setOriginalDistrictName] = useState("");
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
   const [isFocused, setIsFocused] = useState(false); // Focus state to control suggestion visibility
      const suggestionsRef = useRef();
    
  const { id } = useParams();

  // Fetch states
  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await fetch("/api/state/allStates");
        const data = await response.json();
        setStates(data);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };
    fetchStates();
  }, []);

  // Fetch district data for editing
  useEffect(() => {
    const fetchDistrict = async () => {
      try {
        const response = await fetch(
          `/api/district/get/${id}`
        );
        const data = await response.json();
        setFormData({
          statename: data.state.statename,
          districtname: data.districtname,
          stateid: data.state.id,
        });
        setOriginalDistrictName(data.districtname); // Store original district name for comparison
      } catch (error) {
        console.error("Error fetching district:", error);
      }
    };
    fetchDistrict();
  }, [id]);

  // Fetch districts based on the selected state
  useEffect(() => {
    const fetchDistricts = async () => {
      if (formData.stateid) {
        try {
          const response = await fetch(
            `/api/district/state/${formData.stateid}`
          );
          const data = await response.json();
          setDistricts(data);
        } catch (error) {
          console.error("Error fetching districts:", error);
        }
      }
    };
    fetchDistricts();
  }, [formData.stateid]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };

      if (name === "statename") {
        const selectedState = states.find((state) => state.statename === value);
        if (selectedState) {
          updatedData.stateid = selectedState.id;
        }
      }

      // Update original district name when the statename changes
      if (name === "statename" && updatedData.stateid !== formData.stateid) {
        setOriginalDistrictName(formData.districtname);
      }
      return updatedData;
    });

       // Clear error if the user starts modifying the state name
  if (name === "districtname") {
    setError("");

        // Check if the state already exists (excluding the current state being edited)
        if (districtExist(value) && value !== originalDistrictName) {
          setError("This district already exists.");
        } else {
          setError(""); // Clear error when state name is valid
        }
    // Filter suggestions
    if ( value) {
      const filteredSuggestions = districts.filter((district) =>
        district.districtname.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }}
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, districtname: suggestion.districtname });
    // Clear suggestions and error when a suggestion is clicked
    setSuggestions([]);
    setError("");
  };

  // Check if district already exists except for the current district being edited
  const districtExist = (districtname) => {
    return districts.some(
      (district) =>
        district.districtname.toLowerCase() === districtname.toLowerCase() &&
        district.id !== id // Exclude the current district being edited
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
    const { stateid, districtname } = formData;

    // Ensure district does not exist for the selected state (excluding the current district)
    if (districtExist(districtname) && districtname !== originalDistrictName) {
      setError("This district already exists.");
      return;
    }

    if (!stateid || !districtname) {
      setMessage("Both fields are required.");
      setTimeout(() => setMessage(""), 1000); // Clear the message after 1 second
      return;
    }

    try {
      const response = await fetch(
        `/api/district/update/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            stateid,
            districtname,
          }),
        }
      );

      if (!response.ok) {
        const errorResponse = await response.json();
        setMessage(errorResponse.message || "Error updating district");
        throw new Error(errorResponse.message || "Error updating district");
      }

      const updatedDistrict = await response.json();
      setStates(
        states.map((state) =>
          state.id === updatedDistrict.id ? updatedDistrict : state
        )
      );
      setFormData({ statename: "", districtname: "", stateid: "" });
      setMessage("District updated successfully!");
      navigate("/DistrictTable");
    } catch (error) {
      setMessage("Failed to update district. Please try again later.");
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
            Edit District
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              <div
                className="mb-3 w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="stateInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  State:
                </label>
                <select
                  name="statename"
                  value={formData.statename}
                  onChange={handleChange}
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  required
                >
                  <option value="">Select a State</option>
                  {states.map((state) => (
                    <option key={state.id} value={state.statename}>
                      {state.statename}
                    </option>
                  ))}
                </select>
              </div>

              <div
                className="mb-4 position-relative w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="districtInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  District:
                </label>
                <input
                  type="text"
                  id="districtInput"
                  name="districtname"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  placeholder="Enter district name"
                  value={formData.districtname}
                  onChange={handleChange}
                  onFocus={handleFocus}   // Track focus
                  onBlur={handleBlur}     // Track blur (losing focus)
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
                    // style={{ cursor: "pointer" }}

                      >
                        {suggestion.districtname}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {error && <div className="alert alert-danger">{error}</div>}
 {/* Show success or general message */}
 {message && (
                <div
                  className={`alert ${
                    message.includes("successfully")
                      ? "alert-success"
                      : message.includes("already exists")
                      ? "alert-warning"
                      : "alert-info"
                  }`}
                >
                  {message}
                </div>
              )}
              <div className="d-flex justify-content-center mt-5">
                <button
                  className="btn btn-primary px-4"
                  type="submit"
                  disabled={error ? true : false || !formData.statename || !formData.districtname}
                >
                  Update District
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditDistrict;
