import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const AddTaluka = () => {
  const [districts, setDistricts] = useState([]);
  const [talukas, setTalukas] = useState([]);
  const [formData, setFormData] = useState({
    districtid: "",
    talukaname: "",
  });
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false); // Loading state
  const navigate = useNavigate();

  // Refs for focus handling
  const districtInputRef = useRef(null);
  const talukaInputRef = useRef(null);

  // Fetch districts on component mount
  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        setLoading(true); // Start loading
        const response = await fetch(
          "/api/district/allDistricts"
        );
        const data = await response.json();
        if (Array.isArray(data)) {
          setDistricts(data);
        }
      } catch (error) {
        console.error("Error fetching districts:", error);
        setMessage("Error fetching districts. Please try again later.");
      } finally {
        setLoading(false); // Stop loading
      }
    };
    fetchDistricts();
  }, []);

  // Fetch talukas when a district is selected
  useEffect(() => {
    const fetchTalukas = async () => {
      if (formData.districtid) {
        const selectedDistrict = districts.find(
          (district) => district.id === formData.districtid
        );
        if (selectedDistrict) {
          try {
            setLoading(true); // Start loading
            const response = await fetch(
              `/api/taluka/district/${selectedDistrict.id}`
            );
            const data = await response.json();
            setTalukas(data);
          } catch (error) {
            console.error("Error fetching talukas:", error);
            setMessage("Error fetching talukas. Please try again later.");
          } finally {
            setLoading(false); // Stop loading
          }
        }
      }
    };
    fetchTalukas();
  }, [formData.districtid, districts]);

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
    if (name === "talukaname" && value) {
      const filteredSuggestions = talukas.filter((taluka) =>
        taluka.talukaname.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }

    const talukaExists = talukas.some(
      (taluka) => taluka.talukaname.toLowerCase().trim() === value.toLowerCase().trim()
    );
    if (talukaExists) {
      setError("Taluka already exists in this District.");
    } else {
      setMessage("");
      setError("");
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, talukaname: suggestion.talukaname });
    setSuggestions([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { districtid, talukaname } = formData;

    // Validation checks
    if (!districtid) {
      setMessage("District is required.");
      districtInputRef.current.focus(); // Set focus to district input
      return;
    }

    if (!talukaname) {
      setMessage("Taluka name is required.");
      talukaInputRef.current.focus(); // Set focus to taluka input
      return;
    }

    // Check if taluka already exists
    if (talukas.some((taluka) => taluka.talukaname === talukaname)) {
      setMessage("Taluka already exists in this district.");
      // talukaInputRef.current.focus(); // Set focus to taluka input
      return;
    }

    try {
      const response = await fetch("/api/taluka/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          districtid,
          talukaname,
        }),
      });

      if (!response.ok) {
        throw new Error("Error adding taluka");
      }

      const newTaluka = await response.json();
      setTalukas([...talukas, newTaluka]);
      setFormData({ districtid: "", talukaname: "" });
      setMessage("Taluka added successfully!");
      setError("");

      setTimeout(() => {
        navigate("/TalukaTable");
      }, 1000);
    } catch (error) {
      console.error("Error adding taluka:", error);
      setMessage("Failed to add taluka. Please try again later.");
    }
  };
  const handleBlur = () => {
    setTimeout(() => {
      setSuggestions([]); // Hide suggestions after blur
    }, 150);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-4">
        <div
          className="card shadow-lg p-5 rounded-4"
          style={{ backgroundColor: "#F9F9F9" }}
        >
          <h2 className="text-center mb-4 font-weight-bold text-primary">
            Add Taluka
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              {/* District Input */}
              <div
                className="mb-3 w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="districtInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  District:
                </label>
                <select
                  ref={districtInputRef}
                  name="districtid"
                  value={formData.districtid}
                  onChange={handleChange}
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  required
                >
                  <option value="">Select a District</option>
                  {districts.map((district) => (
                    <option key={district.id} value={district.id}>
                      {district.districtname}
                    </option>
                  ))}
                </select>
              </div>
              {/* Taluka Input */}
              <div
                className="mb-4 position-relative w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="talukaInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  Taluka:
                </label>
                <input
                  ref={talukaInputRef}
                  type="text"
                  id="talukaInput"
                  name="talukaname"
                  className={`form-control ${
                    error ? "is-invalid" : ""
                  } form-control-lg rounded-3 shadow-sm`}
                  placeholder="Enter taluka name"
                  value={formData.talukaname}
                  onChange={handleChange}
                  onBlur={handleBlur}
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
                        className="p-2 cursor-pointer"
                        style={{
                          transition: "background-color 0.3s",
                        }}
                      >
                        {suggestion.talukaname}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {error && <div className="alert alert-danger">{error}</div>}

              {/* Display message */}
              {message && <div className="alert alert-info">{message}</div>}
              <div className="d-flex justify-content-center mt-5">
                <button
                  className="btn btn-primary px-4"
                  type="submit"
                  disabled={error ? true : false || !formData.districtid || !formData.talukaname}
                >
                  {loading ? "Adding..." : "Add Taluka"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTaluka;
