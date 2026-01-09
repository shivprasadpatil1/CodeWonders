import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
const EditVillageCity = () => {
  const [talukas, setTalukas] = useState([]);
  const [villageCities, setVillageCities] = useState([]);
  const [formData, setFormData] = useState({
    districtname: "",
    villagecityname: "",
    districtid: "",
  });
  const [originalVillageCityName, setOriginalVillageCityName] = useState("");
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  // Fetch village city data by ID
  useEffect(() => {
    const fetchVillageCity = async () => {
      try {
        const response = await fetch(`/api/villageCity/get/${id}`);
        const data = await response.json();
        setFormData({
          talukaname: data.taluka.talukaname,
          villagecityname: data.villagecityname,
          talukaid: data.taluka.id,
        });
        setOriginalVillageCityName(data.villagecityname);
      } catch (error) {
        console.error("Error fetching village city:", error);
      }
    };
    fetchVillageCity();
  }, [id]);
  // Fetch districts for dropdown
  useEffect(() => {
    const fetchTalukas = async () => {
      try {
        const response = await fetch("/api/taluka/allTaluka");
        const data = await response.json();
        setTalukas(data);
      } catch (error) {
        console.error("Error fetching districts:", error);
      }
    };
    fetchTalukas();
  }, []);
  // Fetch village cities based on selected taluka
  useEffect(() => {
    const fetchVillageCitiesForTaluka = async () => {
      if (formData.talukaid) {
        try {
          const response = await fetch(`/api/villageCity/taluka/${formData.talukaid}`);
          const data = await response.json();
          setVillageCities(data);
        } catch (error) {
          console.error("Error fetching village cities:", error);
        }
      }
    };
    fetchVillageCitiesForTaluka();
  }, [formData.talukaid]);
  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };
      return updatedData;
    });
    if (name === "villagecityname" && value) {
      const filteredSuggestions = villageCities.filter((villageCity) =>
        villageCity.villagecityname.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  };
  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, villagecityname: suggestion.villagecityname });
    setSuggestions([]);
    setError("");
  };
  // Check if village city already exists
  const villageCityExist = (villagecityname) => {
    return villageCities.some(
      (villageCity) =>
        villageCity.villagecityname.toLowerCase() === villagecityname.toLowerCase() &&
        villageCity.id !== id // Exclude current village city
    );
  };
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { talukaid, villagecityname } = formData;
    // Ensure village city does not already exist in the selected district
    if (villagecityname !== originalVillageCityName && villageCityExist(villagecityname)) {
      setError("This village city already exists.");
      setTimeout(() => setError(""), 2000);
      return;
    }
    if (!talukaid || !villagecityname) {
      setMessage("All fields are required.");
      setTimeout(() => setMessage(""), 1000);
      return;
    }
    try {
      const response = await fetch(`/api/villageCity/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ talukaid, villagecityname }),
      });
      if (!response.ok) {
        const errorResponse = await response.json();
        setMessage(errorResponse.message || "Error updating village city");
        throw new Error(errorResponse.message || "Error updating village city");
      }
      const updatedVillageCity = await response.json();
      setVillageCities((prevVillageCities) =>
        prevVillageCities.map((villageCity) =>
          villageCity.id === updatedVillageCity.id ? updatedVillageCity : villageCity
        )
      );
      setFormData({ talukaname: "", villagecityname: "", talukaid: "" });
      setMessage("Village city updated successfully!");
      setTimeout(() => setMessage(""), 1000);
      navigate("/VillageCityTable");
    } catch (error) {
      setMessage("Failed to update village city. Please try again later.");
      setTimeout(() => setMessage(""), 1000);
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-6">
        <div className="card shadow-lg p-5 rounded-4" style={{ backgroundColor: "#F9F9F9" }}>
          <h2 className="text-center mb-4 font-weight-bold text-primary">Edit Village City</h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              <div className="mb-3 w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <label htmlFor="talukaInput" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                  Taluka:
                </label>
                <select
                  name="talukaname"
                  value={formData.talukaname}
                  onChange={handleChange}
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  required
                >
                  <option value="">Select a Taluka</option>
                  {talukas.map((taluka) => (
                    <option key={taluka.id} value={taluka.talukaname}>
                      {taluka.talukaname}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4 position-relative w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <label htmlFor="villageCityInput" className="form-label font-weight-medium" style={{ fontSize: "14px", fontWeight: "600" }}>
                  Village City:
                </label>
                <input
                  type="text"
                  id="villageCityInput"
                  name="villagecityname"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  placeholder="Enter village city name"
                  value={formData.villagecityname}
                  onChange={handleChange}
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
                      >
                        {suggestion.villagecityname}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {error && <div className="alert alert-danger">{error}</div>}
              {message && <div className="alert alert-info">{message}</div>}
              <div className="d-flex justify-content-center mt-5">
                <button className="btn btn-primary px-4" type="submit" disabled={error || !formData.districtname || !formData.villagecityname }>
                  Update Village City
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default EditVillageCity;





