import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const AddVillagecity = () => {
  const [talukas, setTalukas] = useState([]);
  const [villagesCities, setVillagesCities] = useState([]);
  const [formData, setFormData] = useState({
    talukaid: "",
    talukaname: "",
    villagecityname: "",
  });
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTalukas = async () => {
      try {
        const response = await fetch("/api/taluka/allTaluka");
        const data = await response.json();
        if (Array.isArray(data)) {
          setTalukas(data);
        }
      } catch (error) {
        console.error("Error fetching talukas:", error);
      }
    };
    fetchTalukas();
  }, []);
  useEffect(() => {
    const fetchVillagesCities = async () => {
      if (formData.talukaid) {
        const selectedTaluka = talukas.find(
          (taluka) => taluka.id === formData.talukaid
        );
        if (selectedTaluka) {
          try {
            const response = await fetch(
              `/api/villagecity/taluka/${selectedTaluka.id}`
            );
            const data = await response.json();
            setVillagesCities(data);
          } catch (error) {
            console.error("Error fetching villages and cities:", error);
          }
        }
      }
    };
    fetchVillagesCities();
  }, [formData.talukaid, talukas]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };
      return updatedData;
    });
    if (name === "talukaid" && value) {
      const selectedTaluka = talukas.find((taluka) => taluka.id === value);
      if (selectedTaluka) {
        setFormData((prevData) => ({
          ...prevData,
          talukaname: selectedTaluka.talukaname,
        }));
      }
    }
    if (name === "villagecityname" && value) {
      const filteredSuggestions = villagesCities.filter((villagecity) =>
        villagecity.villagecityname.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
    const villagecityExists = villagesCities.some(
      (villagecity) =>
        villagecity.villagecityname.toLowerCase() === value.toLowerCase()
    );
    if (villagecityExists) {
      setError("Villagecity already exists in this Taluka.");
    } else {
      setMessage("");
      setError("");
    }
  };
  const handleSuggestionClick = (suggestion) => {
    setFormData({ ...formData, villagecityname: suggestion.villagecityname });
    setSuggestions([]);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { talukaid, villagecityname } = formData;
    if (!talukaid || !villagecityname) {
      setMessage("Both fields are required.");
      setTimeout(() => setMessage(""), 1000); // Clear the message after 3 seconds
      return;
    }
    if (villagesCities.some((vc) => vc.villagecityname === villagecityname)) {
      setMessage("Village/City already exists in this taluka.");
      setTimeout(() => setMessage(""), 1000); // Clear the message after 3 seconds
      return;
    }
    try {
      const response = await fetch("/api/villagecity/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          talukaid,
          villagecityname,
        }),
      });
      if (!response.ok) {
        throw new Error("Error adding village/city");
      }
      const newVillageCity = await response.json();
      setVillagesCities([...villagesCities, newVillageCity]);
      setFormData({ talukaid: "", talukaname: "", villagecityname: "" });
      setMessage("Village/City added successfully!");
      setTimeout(() => {
        navigate("/VillageCityTable");
      }, 1000);
    } catch (error) {
      console.error("Error adding village/city:", error);
      setMessage("Failed to add village/city. Please try again later.");
      setTimeout(() => setMessage(""), 1000); // Clear the error message after 3 seconds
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
            Add Village/City
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="w-100">
              {/* Taluka Input */}
              <div
                className="mb-3 w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="talukaInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  Taluka:
                </label>
                <select
                  name="talukaid"
                  value={formData.talukaid}
                  onChange={handleChange}
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  required
                >
                  <option value="">Select a Taluka</option>
                  {talukas.map((taluka) => (
                    <option key={taluka.id} value={taluka.id}>
                      {taluka.talukaname}
                    </option>
                  ))}
                </select>
              </div>

              {/* Village/City Input */}
              <div
                className="mb-4 position-relative w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                <label
                  htmlFor="villagecityInput"
                  className="form-label font-weight-medium"
                  style={{ fontSize: "14px", fontWeight: "600" }}
                >
                  Village/City:
                </label>
                <input
                  type="text"
                  id="villagecityInput"
                  name="villagecityname"
                  className={`form-control ${
                    error ? "is-invalid" : ""
                  } form-control-lg rounded-3 shadow-sm`}
                  placeholder="Enter village/city name"
                  value={formData.villagecityname}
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
                        {suggestion.villagecityname}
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
                  disabled={
                    error
                      ? true
                      : false || !formData.talukaid || !formData.villagecityname
                  }
                >
                  Add Village/City
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default AddVillagecity;
