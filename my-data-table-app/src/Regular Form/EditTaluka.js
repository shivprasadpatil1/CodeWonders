import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
const EditTaluka = () => {
  const [districts, setDistricts] = useState([]);
  const [talukas, setTalukas] = useState([]);
  const [formData, setFormData] = useState({
    districtname: "",
    talukaname: "",
    districtid: "",
  });
  const [originalTalukaName, setOriginalTalukaName] = useState("");
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  
  useEffect(() => {
    const fetchTaluka = async () => {
      try {
        const response = await fetch(`/api/taluka/get/${id}`);
        const data = await response.json();
        setFormData({
          districtname: data.district.districtname,
          talukaname: data.talukaname,
          districtid: data.district.id,
        });
        setOriginalTalukaName(data.talukaname);
      } catch (error) {
        console.error("Error fetching taluka:", error);
      }
    };
    fetchTaluka();
  }, [id]);

  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        const response = await fetch("/api/district/allDistricts");
        const data = await response.json();
        setDistricts(data);
      } catch (error) {
        console.error("Error fetching districts:", error);
      }
    };
    fetchDistricts();
  }, []);

  useEffect(() => {
    const fetchTalukasForDistrict = async () => {
      if (formData.districtid) {
        try {
          const response = await fetch(`/api/taluka/district/${formData.districtid}`);
          const data = await response.json();
          setTalukas(data);
        } catch (error) {
          console.error("Error fetching talukas:", error);
        }
      }
    };
    fetchTalukasForDistrict();
  }, [formData.districtid]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };

      if (name === "districtname") {
        const selectedDistrict = districts.find(
          (district) => district.districtname === value
        );
        if (selectedDistrict) {
          updatedData.districtid = selectedDistrict.id;
        }
      }
      return updatedData;
    });

    if (name === "talukaname") {
      handleTalukaNameChange(value);
    }
  };

  const handleTalukaNameChange = (value) => {
    if (value) {
      const filteredSuggestions = talukas.filter((taluka) =>
        taluka.talukaname.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }

    // Validate Taluka Name
    if (talukaExist(value)) {
      setError("This taluka already exists.");
    } else {
      setError("");
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, talukaname: suggestion.talukaname });
    setSuggestions([]);
    setError("");
  };

  const talukaExist = (talukaname) => {
    return talukas.some(
      (taluka) =>
        taluka.talukaname.toLowerCase() === talukaname.toLowerCase() &&
        taluka.id !== id
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { districtid, talukaname } = formData;

    if (talukaExist(talukaname)) {
      setError("This taluka already exists.");
      return;
    }

    if (!districtid || !talukaname) {
      setMessage("All fields are required.");
      return;
    }

    try {
      const response = await fetch(`/api/taluka/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ districtid, talukaname }),
      });

      if (response.ok) {
        setMessage("Taluka updated successfully!");
        setTimeout(() => setMessage(""), 1000);
        navigate("/TalukaTable");
      } else {
        const errorResponse = await response.json();
        setMessage(errorResponse.message || "Error updating taluka");
      }
    } catch (error) {
      setMessage("Failed to update taluka. Please try again later.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-6">
        <div className="card shadow-lg p-5 rounded-4" style={{ backgroundColor: "#F9F9F9" }}>
          <h2 className="text-center mb-4 font-weight-bold text-primary">Edit Taluka</h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              <div className="mb-3 w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <label htmlFor="districtInput" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                  District:
                </label>
                <select
                  name="districtname"
                  value={formData.districtname}
                  onChange={handleChange}
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  required
                >
                  <option value="">Select a District</option>
                  {districts.map((district) => (
                    <option key={district.id} value={district.districtname}>
                      {district.districtname}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4 position-relative w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <label htmlFor="talukaInput" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                  Taluka:
                </label>
                <input
                  type="text"
                  id="talukaInput"
                  name="talukaname"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  placeholder="Enter taluka name"
                  value={formData.talukaname}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  required
                />
                {suggestions.length > 0 && isFocused && (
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
                      >
                        {suggestion.talukaname}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {error && <div className="alert alert-danger">{error}</div>}
              {message && <div className="alert alert-info">{message}</div>}

              <div className="d-flex justify-content-center mt-5">
                <button className="btn btn-primary px-4" type="submit" disabled={error || !formData.talukaname || !formData.districtname}>
                  Update Taluka
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditTaluka;
