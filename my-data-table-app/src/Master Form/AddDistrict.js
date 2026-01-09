import React, { useEffect, useState, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const AddDistrict = () => {
  const [formData, setFormData] = useState({
    statename: "",
    districtname: "",
    stateid: "",
  });
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  
  // const districtInputRef = useRef(null);
  // const suggestionsRef = useRef(null);

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await fetch("/api/state/allStates");
        if (!response.ok) throw new Error("Failed to fetch states");
        const data = await response.json();
        setStates(data);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };
    fetchStates();
  }, []);

  useEffect(() => {
    const fetchDistricts = async () => {
      if (formData.statename) {
        const selectedState = states.find(
          (state) => state.statename === formData.statename
        );
        if (selectedState) {
          try {
            const response = await fetch(
              `/api/district/state/${selectedState.id}`
            );
            if (!response.ok) throw new Error("Failed to fetch districts");

            const data = await response.json();
            setDistricts(data);
          } catch (error) {
            console.error("Error fetching districts:", error);
          }
        }
      }
    };
    fetchDistricts();
  }, [formData.statename, states]);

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
      return updatedData;
    });

    if (name === "districtname" && value) {
      const filteredSuggestions = districts.filter((district) =>
        district.districtname.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }

    const districtExist = districts.some(
      (district) => district.districtname.toLowerCase().trim() === value.toLowerCase().trim()
    );
    if (districtExist) {
      setError("District already exists in this State.");
    } else {
      setMessage("");
      setError("");
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setFormData((prevData) => ({
      ...prevData,
      districtname: suggestion.districtname,
    }));
    setSuggestions([]);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { statename, districtname, stateid } = formData;

    if (!statename || !districtname || !stateid) {
      setError("All fields are required.");
      return;
    }

    if (districts.some((district) => district.districtname === districtname)) {
      setError("District already exists in this State.");
      return;
    }

    try {
      const response = await fetch("/api/district/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ stateid, districtname }),
      });

      if (!response.ok) throw new Error("Error adding district");

      const newDistrict = await response.json();
      setDistricts([...districts, newDistrict]);
      setFormData({ statename: "", districtname: "", stateid: "" });
      setMessage("District added successfully!");
      setError("");
      clearForm();
      setTimeout(() => {
        navigate("/DistrictTable");
      }, 1500);
    } catch (error) {
      console.error("Error adding district:", error);
      setMessage("Failed to add district. Please try again later.");
      setError("");
    }
  };

  const clearForm = () => {
    setFormData({ statename: "", districtname: "" });
    setSuggestions([]);
    setError("");
  };

  const handleBlur = () => {
    setTimeout(() => {
      setSuggestions([]); // Hide suggestions after blur
    }, 150); 
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="col-12 col-md-4">
        <div
          className="card shadow-lg p-5 rounded-4"
          style={{ backgroundColor: "#F9F9F9" }}
        >
          <h2 className="text-center mb-4 font-weight-bold text-primary">
            Add District
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              <div
                className="mb-3 w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="stateSelect"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  State
                </label>
                <select
                  id="stateSelect"
                  name="statename"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  value={formData.statename}
                  onChange={handleChange}
                >
                  <option value="">Select State</option>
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
                  Add New District
                </label>
                <input
                  id="districtInput"
                  name="districtname"
                  type="text"
                  className={`form-control ${
                    error ? "is-invalid" : ""
                  } form-control-lg rounded-3 shadow-sm`}
                  value={formData.districtname}
                  onChange={handleChange}
                  onBlur={handleBlur} 
                  placeholder="Enter new district"
                  required
                />
                {suggestions.length > 0 && (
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
                        className="p-2 border-bottom"
                        style={{ cursor: "pointer" }}
                      >
                        {suggestion.districtname}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {error && <div className="text-danger mt-2 text-center">{error}</div>}
              
              {message && (
                <div
                  className="alert alert-success "
                >
                  {message}
                </div>
              )}

              <div className="d-flex justify-content-center mt-4">
                <button
                  className="btn btn-primary px-4"
                  type="submit"
                  disabled={error ? true : false || !formData.statename || !formData.districtname}
                >
                  Add District
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddDistrict;
