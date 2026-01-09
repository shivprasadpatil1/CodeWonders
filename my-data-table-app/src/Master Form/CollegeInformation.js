import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import Creatable from "react-select/creatable";

import Select from "react-select";
import PersonForm from "../component/PersonForm";
import CollegeCourseForm from "../component/CollegeCourseForm";
import { useNavigate } from "react-router-dom";

function CollegeInformation() {
  const [formData, setFormData] = useState({
    collegename: "",
    university: "",
    collegecampus: "",
    collegeaddress: "",
    collegecountry: "",
    collegestate: "",
    collegedistrict: "",
    collegetaluka: "",
    collegecity: "",
    collegephoneno: "",
    collegeemail: "",
    collegepincode: "",
    collegestatus: "",
  });

  const [validationMessages, setValidationMessages] = useState({
    collegename: "",
    collegephoneno: "",
    collegepincode: "",
    university: "",
    collegecampus: "",
    collegecountry: "",
  });

  const [loading, setLoading] = useState({
    colleges: true,
    universities: true,
    countries: true,
    states: false,
    districts: false,
    talukas: false,
    cities: false,
  });

  const [suggestions, setSuggestions] = useState([]);
  const [formErrors, setFormErrors] = useState([]);
  const [formsErrors, setFormsErrors] = useState([]);

  const [colleges, setColleges] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [talukas, setTalukas] = useState([]);
  const [cities, setCities] = useState([]);
  const [personData, setPersonData] = useState([]);
  const [courseData, setCourseData] = useState([]);
  const [error, setError] = useState(""); // To display error if country already exists
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate(); // Define navigate using useNavigate hook

  // Fetch initial data
  useEffect(() => {
    fetchColleges();
    fetchUniversities();
    fetchCountries();
    fetchStates();
  }, []);

  // Fetch colleges from the backend
  const fetchColleges = async () => {
    setLoading((prev) => ({ ...prev, colleges: true }));
    try {
      const response = await axios.get("http://localhost:3000/api/college/all");
      setColleges(
        response.data.map((college) => ({
          value: college.id,
          label: college.collegename,
        }))
      );
    } catch (error) {
      console.error("Error fetching colleges:", error);
    } finally {
      setLoading((prev) => ({ ...prev, colleges: false }));
    }
  };

  // Fetch universities from the backend
  const fetchUniversities = async () => {
    setLoading((prev) => ({ ...prev, universities: true }));
    try {
      const response = await fetch("http://localhost:3000/api/university/get");

      // Check if the response is successful (status 200-299)
      if (!response.ok) {
        throw new Error("Failed to fetch universities");
      }

      const data = await response.json();

      // Log the fetched data to verify structure
      console.log("Fetched universities data:", data);

      // Ensure that the data is an array and contains results
      if (Array.isArray(data) && data.length > 0) {
        // Format the universities data for react-select
        const formattedUniversity = data.map((university) => ({
          value: university.id, // Use university ID as the value
          label: university.universityname, // Use university name as the label
        }));
        setUniversities(formattedUniversity); // Store fetched universities
      } else {
        console.warn("No universities found.");
        setUniversities([]); // Reset universities if no data is found
      }
    } catch (error) {
      console.error("Error fetching universities:", error); // Log error message
    } finally {
      setLoading((prev) => ({ ...prev, universities: false })); // Set loading to false after request completes
    }
  };

  // Fetch countries from the backend
  const fetchCountries = async () => {
    setLoading((prev) => ({ ...prev, countries: true }));
    try {
      const response = await fetch("http://localhost:3000/api/country/get");
      const data = await response.json();

      // Format the country data for react-select
      const formattedCountries = data.map((country) => ({
        value: country.id, // Use country ID as the value
        label: country.countryname, // Use country name as the label
      }));

      setCountries(formattedCountries); // Set the countries state
    } catch (error) {
      console.error("Error fetching countries:", error);
    } finally {
      setLoading((prev) => ({ ...prev, countries: false }));
    }
  };

  // Fetch states based on selected country
  // Fetch states based on selected country
  const fetchStates = async () => {
    // Check if a country is selected before making the API call
    if (formData.collegecountry) {
      const selectedCountry = countries.find(
        (country) => country.value === formData.collegecountry
      );

      // Ensure the selected country exists
      if (selectedCountry) {
        setLoading((prev) => ({ ...prev, states: true })); // Set loading for states

        try {
          // Make the API request for fetching states
          const response = await fetch(
            `http://localhost:3000/api/state/country/${selectedCountry.value}`
          );

          // Check if the response is successful (status 200-299)
          if (!response.ok) {
            throw new Error("Failed to fetch states");
          }

          const data = await response.json();

          // Ensure that the data is an array and has content
          if (Array.isArray(data) && data.length > 0) {
            // Format the state data for react-select
            const formattedStates = data.map((state) => ({
              value: state.id, // Use state ID as the value
              label: state.statename, // Use state name as the label
            }));

            setStates(formattedStates); // Set the states state with formatted data

            // Reset related fields in formData
            // Reset related fields when country changes
            setFormData((prev) => ({
              ...prev,
              collegestate: "", // Reset state
              collegedistrict: "", // Reset district
              collegetaluka: "", // Reset taluka
              collegecity: "", // Reset city
            }));

            setDistricts([]); // Clear districts when country changes
            setTalukas([]); // Clear talukas when country changes
          } else {
            console.warn("No states found for the selected country");
            setStates([]); // Reset states in case of empty data
          }
        } catch (error) {
          console.error("Error fetching states:", error.message); // Improved error logging
        } finally {
          setLoading((prev) => ({ ...prev, states: false })); // Set loading for states to false
        }
      } else {
        console.warn("Selected country not found");
      }
    }
  };

  // Use effect hook to fetch states when the country changes
  useEffect(() => {
    console.log("Country changed:", formData.collegecountry);
    // Only trigger fetching of states if country is selected and formData.collegecountry changes
    if (formData.collegecountry) {
      // Reset districts, talukas, and cities when country changes
      setDistricts([]);
      setTalukas([]);
      setCities([]);

      fetchStates();
    }
  }, [formData.collegecountry, countries]); // Dependency array ensures it runs when `collegecountry` changes

  useEffect(() => {
    const fetchDistricts = async () => {
      if (formData.collegestate) {
        // Find the selected state by matching the state value (assuming formData.collegestate stores the state's id or value)
        const selectedState = states.find(
          (state) => state.value === formData.collegestate
        );

        if (selectedState) {
          setLoading((prev) => ({ ...prev, districts: true })); // Set loading for districts

          try {
            // Fetch districts based on the selected state's ID or value
            const response = await fetch(
              `http://localhost:3000/api/district/state/${selectedState.value}`
            );

            // Check if the response is successful
            if (!response.ok) throw new Error("Failed to fetch districts");

            const data = await response.json();

            // Ensure that the data is an array and contains results
            if (Array.isArray(data) && data.length > 0) {
              // Format the state data for react-select
              const formattedDistricts = data.map((district) => ({
                value: district.id, // Use state ID as the value
                label: district.districtname, // Use state name as the label
              }));
              setDistricts(formattedDistricts); // Set the districts data
            } else {
              console.warn("No districts found for the selected state");
              setDistricts([]); // Reset districts if no data is found

              // Reset related fields when country changes
              setFormData((prev) => ({
                ...prev,
                // collegestate: "", // Reset state
                collegedistrict: "", // Reset district
                collegetaluka: "", // Reset taluka
                collegecity: "", // Reset city
              }));

              // setDistricts([]); // Clear districts when country changes
              setTalukas([]); // Clear talukas when country changes
            }
          } catch (error) {
            console.error("Error fetching districts:", error.message); // Log the error message
          } finally {
            setLoading((prev) => ({ ...prev, districts: false })); // Set loading to false after request completes
          }
        } else {
          console.warn("Selected state not found");
        }
      }
    };

    fetchDistricts(); // Call fetchDistricts whenever `formData.collegestate` or `states` changes
  }, [formData.collegestate, states]); // Dependency array: refetch when the selected state or states change

  // Fetch talukas based on selected district
  // Fetch talukas based on selected district
  useEffect(() => {
    const fetchTalukas = async () => {
      if (formData.collegedistrict) {
        const selectedDistrict = districts.find(
          (district) => district.value === formData.collegedistrict
        );
        if (selectedDistrict) {
          setLoading((prev) => ({ ...prev, talukas: true })); // Set loading for talukas

          try {
            const response = await fetch(
              `http://localhost:3000/api/taluka/district/${selectedDistrict.value}`
            );

            // Check if the response is successful (status 200-299)
            if (!response.ok) {
              throw new Error("Failed to fetch talukas");
            }

            const data = await response.json();

            // Ensure that the data is an array and contains results
            if (Array.isArray(data) && data.length > 0) {
              // Format the taluka data for react-select
              const formattedTalukas = data.map((taluka) => ({
                value: taluka.id, // Use taluka ID as the value
                label: taluka.talukaname, // Use taluka name as the label
              }));
              setTalukas(formattedTalukas); // Set the talukas data
            } else {
              console.warn("No talukas found for the selected district");
              setTalukas([]); // Reset talukas if no data is found
            }
          } catch (error) {
            console.error("Error fetching talukas:", error); // Log error message
          } finally {
            setLoading((prev) => ({ ...prev, talukas: false })); // Set loading to false after request completes
          }
        }
      }
    };
    fetchTalukas(); // Call fetchTalukas whenever `formData.collegedistrict` or `districts` changes
  }, [formData.collegedistrict, districts]); // Dependency array: refetch when the selected district or districts change

  /// Fetch cities based on selected taluka
  useEffect(() => {
    const fetchCities = async () => {
      if (formData.collegetaluka) {
        const selectedTaluka = talukas.find(
          (taluka) => taluka.value === formData.collegetaluka
        );

        // Log to check if the selected taluka is correct
        console.log("Selected Taluka: ", selectedTaluka);

        if (selectedTaluka) {
          setLoading((prev) => ({ ...prev, cities: true })); // Set loading for cities

          try {
            // Log the URL being used for the fetch request
            console.log("Fetching cities for taluka ID:", selectedTaluka.value);

            const response = await fetch(
              `http://localhost:3000/api/villagecity/taluka/${selectedTaluka.value}`
            );

            // Check if the response is successful (status 200-299)
            if (!response.ok) {
              throw new Error("Failed to fetch cities");
            }

            const data = await response.json();
            console.log("Fetched cities data:", data); // Log the fetched cities data

            // Ensure that the data is an array and contains results
            if (Array.isArray(data) && data.length > 0) {
              // Format the city data for react-select
              const formattedCity = data.map((villagecity) => ({
                value: villagecity.id, // Use city ID as the value
                label: villagecity.villagecityname, // Use city name as the label
              }));
              setCities(formattedCity); // Set the cities data
            } else {
              console.warn("No cities found for the selected taluka");
              setCities([]); // Reset cities if no data is found
            }
          } catch (error) {
            console.error("Error fetching cities:", error); // Log error message
          } finally {
            setLoading((prev) => ({ ...prev, cities: false })); // Set loading to false after request completes
          }
        }
      }
    };
    fetchCities(); // Call fetchCities whenever `formData.collegetaluka` changes
  }, [formData.collegetaluka]); // Dependency array: refetch when the selected taluka changes

  const handleChange = (e, { name } = {}) => {
    if (e && e.target) {
      const { name: inputName, value } = e.target;

      // Handle college name validation
      if (inputName === "collegename") {
        if (value) {
          const filteredSuggestions = colleges.filter((college) =>
            college.label.toLowerCase().includes(value.toLowerCase())
          );
          setSuggestions(filteredSuggestions);
        } else {
          setSuggestions([]);
        }

        const collegeExists = colleges.some(
          (college) => college.label.toLowerCase() === value?.toLowerCase()
        );
        if (collegeExists) {
          setError("College already exists.");
        } else {
          setError("");
        }
      }
      if (inputName === "collegepincode") {
        // Only allow numbers and restrict to a maximum of 6 digits
        const numericValue = value.replace(/[^0-9]/, "").slice(0, 6); // Removes non-numeric characters
        setFormData({ ...formData, [inputName]: numericValue });

        // Validate immediately
        const errorMessage =
          numericValue.length !== 6 ? "Pincode must be 6 digits." : "";
        setValidationMessages((prev) => ({
          ...prev,
          [inputName]: errorMessage,
        }));
        return;
      }
      if (inputName === "collegephoneno") {
        // Only allow numbers and restrict to 10 digits (common phone number length in many countries)
        const numericValue = value.replace(/[^0-9]/g, "").slice(0, 13); // Removes non-numeric characters
        setFormData({ ...formData, [inputName]: numericValue });

        // Validate phone number immediately
        const errorMessage =
          numericValue.length !== 13 ? "Phone number must be 13 digits." : "";
        setValidationMessages((prev) => ({
          ...prev,
          [inputName]: errorMessage,
        }));
        return;
      }
      if (inputName === "collegeemail") {
        // Basic email validation regex
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        const isValidEmail = emailRegex.test(value);
        setFormData({ ...formData, [inputName]: value });

        // Show validation message if email is invalid
        const errorMessage = isValidEmail
          ? ""
          : "Please enter a valid email address.";
        setValidationMessages((prev) => ({
          ...prev,
          [inputName]: errorMessage,
        }));
        return;
      }

      // Update form data with valid input
      setFormData({ ...formData, [inputName]: value || "" });
    } else if (name) {
      // If event is from a `Select` component, handle the value
      const value = e ? e.value : "";
      setFormData({ ...formData, [name]: value });

      // Validation for multiple select fields
      if (
        [
          "university",
          "collegecountry",
          "collegestate",
          "collegedistrict",
          "collegetaluka",
        ].includes(name)
      ) {
        if (!value || value === "default") {
          setValidationMessages((prev) => ({
            ...prev,
            [name]: `Please select a valid ${name
              .replace(/([A-Z])/g, " $1")
              .toLowerCase()}.`,
          }));
        } else {
          setValidationMessages((prev) => ({
            ...prev,
            [name]: "",
          }));
        }
      }
    } else {
      console.warn("No event or name parameter provided in handleChange");
    }
  };

  const handleSuggestionClick = (selectedSuggestion) => {
    setFormData({ ...formData, collegename: selectedSuggestion.label });
    setSuggestions([]); // Clear suggestions after selection
  };

  const handlePersonDataChange = (data, personErrors) => {
    setFormErrors(personErrors);
    setPersonData(data);
  };

  const handleCourseDataChange = (data, courseErrors) => {
    setFormsErrors(courseErrors);
    setCourseData(data);
  };

  const validateField = (name, value) => {
    const isEmpty = (val) => !val || (typeof val === "string" && !val.trim());

    switch (name) {
      case "collegename":
        if (!value.trim()) return "College Name is required.";
        return "";

      case "university":
      case "collegecountry":
      case "collegestate":
      case "collegedistrict":
      case "collegetaluka":
        return isEmpty(value)
          ? `${name.replace(/college|([A-Z])/g, " $1").trim()} is required.`
          : "";

      case "collegecampus":
        if (!value.trim()) return "collegecampus is required.";
        return "";

      case "collegeaddress":
        if (!value.trim()) return "College Address is required.";
        return "";

      case "collegepincode":
        // Check if the pincode is a 6-digit number
        if (!/[1-9][0-9]{5}$/.test(value)) {
          return "Pincode must be exactly 6 digits.";
        }
        return "";

      case "collegephoneno":
        // Check if the pincode is a 6-digit number
        if (!/[1-9][0-9]{5}$/.test(value)) {
          return "College Phone Number must be exactly 13 digits.";
        }
        return "";

      case "collegeemail":
        if (!/\S+@\S+\.\S+/.test(value))
          return "Please enter a valid email address.";
        return "";

      default:
        return "";
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const errorMessage = validateField(name, value);
    setValidationMessages((prev) => ({ ...prev, [name]: errorMessage }));
    // Clear suggestions when the input loses focus
    setTimeout(() => {
      setSuggestions([]);
    }, 200); // Delay to allow suggestion click event to register
  };

  const handleFocus = (e) => {
    const { name } = e.target;
    setValidationMessages((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get the selected city, country, state, district, taluka, etc. based on the ID stored in formData
    const selectedCity = cities.find(
      (city) => city.value === formData.collegecity
    );
    const selectedCountry = countries.find(
      (country) => country.value === formData.collegecountry
    );
    const selectedState = states.find(
      (state) => state.value === formData.collegestate
    );
    const selectedDistrict = districts.find(
      (district) => district.value === formData.collegedistrict
    );
    const selectedTaluka = talukas.find(
      (taluka) => taluka.value === formData.collegetaluka
    );
    const selectedUniversity = universities.find(
      (university) => university.value === formData.university
    );

    const submissionData = {
      collegename: formData.collegename, // This doesn't require any lookup
      university: selectedUniversity ? selectedUniversity.label : "",
      // Send the name instead of ID for each field
      collegecountry: selectedCountry ? selectedCountry.label : "", // Country name
      collegestate: selectedState ? selectedState.label : "", // State name
      collegedistrict: selectedDistrict ? selectedDistrict.label : "", // District name
      collegetaluka: selectedTaluka ? selectedTaluka.label : "", // Taluka name
      // Use city name instead of ID
      collegecity: selectedCity ? selectedCity.label : "", // City name
      collegeaddress: formData.collegeaddress,
      collegepincode: formData.collegepincode,
      collegephoneno: formData.collegephoneno,
      collegeemail: formData.collegeemail,
      collegecampus: formData.collegecampus,
      collegestatus: formData.collegestatus,
      collegePersons: personData,
      collegeCourses: courseData,
    };
    console.log("submit", submissionData);
    console.log("Person Data:", personData);
    console.log("Course Data:", courseData);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/college/create",
        submissionData
      );
      // const data = await response.json();
      setSuccessMessage("Data added successfully!");

      console.log("Form submitted successfully:", response);
      // Reset the form and clear errors if successful
      clearForm();
      // Navigate to the data table page after a short delay to show the success message
      setTimeout(() => {
        navigate("/CollegeTable");
      }, 1500); // 1.5 seconds delay for the success message to be visible
    } catch (error) {
      console.error("Error submitting form:", error);
      // Log the error response to see details
      console.error("Error details:", error.response?.data || error.message);
    }
  };
  const clearForm = () => {
    setFormData({
      collegename: "",
      university: "",
      collegecampus: "",
      collegeaddress: "",
      collegecountry: "",
      collegestate: "",
      collegedistrict: "",
      collegetaluka: "",
      collegecity: "",
      collegephoneno: "",
      collegeemail: "",
      collegepincode: "",
      collegestatus: "",
    });
    setError(""); // Clear any error message
  };

  return (
    <div className="container col-md-10  mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10">
          <form
            onSubmit={handleSubmit}
            className="shadow px-5 mb-5 rounded bg-light"
          >
            <fieldset className="row mb-4 border border-dark-subtle p-4 rounded">
              <h2 className="d-flex justify-content-center text-primary ">
                College Information
              </h2>
              <div className="row mb-3">
                <div className="col-12 pt-5">
                  <label className="fw-medium form-label">
                    <strong>College Name:</strong>
                  </label>
                  <input
                    name="collegename"
                    type="text"
                    className={`form-control ${
                      error ? "is-invalid" : ""
                    }  rounded-3 shadow-sm`}
                    placeholder="Enter College Name"
                    value={formData.collegename}
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    required
                  />
                  {error && <p className="text-danger">{error}</p>}{" "}
                  {/* Display error message here */}
                  {validationMessages.collegename && (
                    <small className="text-danger">
                      {validationMessages.collegename}
                    </small>
                  )}
                  {suggestions.length > 0 && (
                    <ul
                      className="list-unstyled border rounded  "
                      style={{
                        position: "absolute",
                        backgroundColor: "white",
                        width: "100%",
                        maxHeight: "100px",
                        overflowY: "auto",
                        zIndex: "100",
                        border: "1px solid #ccc",
                      }}
                    >
                      {suggestions.map((suggestion) => (
                        <li
                          key={suggestion.value}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="p-2 cursor-pointer"
                          style={{ transition: "background-color 0.3s" }}
                        >
                          {suggestion.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>University:</strong>
                    <span className="text-danger"> *</span>
                  </label>
                  <Select
                    name="university"
                    options={universities}
                    value={universities.find(
                      (option) => option.value === formData.university
                    )}
                    onChange={(e) => handleChange(e, { name: "university" })}
                    placeholder="Select University"
                    isSearchable
                    required
                  />

                  {validationMessages.university && (
                    <small className="text-danger">
                      {validationMessages.university}
                    </small>
                  )}
                </div>

                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>Campus:</strong>
                  </label>
                  <input
                    type="text"
                    name="collegecampus"
                    className="form-control"
                    placeholder="Enter your Campus name"
                    value={formData.collegecampus}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    onChange={handleChange}
                    required
                  />
                  {validationMessages.collegecampus && (
                    <small className="text-danger">
                      {validationMessages.collegecampus}
                    </small>
                  )}
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-12">
                  <label className="fw-medium">
                    <strong>College Address:</strong>
                  </label>
                  <input
                    type="text"
                    name="collegeaddress"
                    className="form-control"
                    value={formData.collegeaddress}
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    placeholder="Enter your College Address"
                    required
                  />
                  {/* Display error message here */}
                  {validationMessages.collegeaddress && (
                    <small className="text-danger">
                      {validationMessages.collegeaddress}
                    </small>
                  )}
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>College Country:</strong>
                  </label>
                  <Select
                    name="collegecountry"
                    options={countries}
                    value={countries.find(
                      (option) => option.value === formData.collegecountry
                    )}
                    onChange={(e) =>
                      handleChange(e, { name: "collegecountry" })
                    }
                    placeholder="Select Country"
                    isSearchable
                    // isClearable
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>College State:</strong>
                  </label>
                  <Select
                    name="collegestate"
                    options={states}
                    value={
                      formData.collegestate
                        ? states.find(
                            (option) => option.value === formData.collegestate
                          )
                        : null
                    }
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    placeholder="Select State"
                    isDisabled={!formData.collegecountry}
                    isSearchable
                    // isClearable
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>District:</strong>
                  </label>
                  <Select
                    name="collegedistrict"
                    options={districts}
                    value={
                      formData.collegedistrict
                        ? states.find(
                            (option) =>
                              option.value === formData.collegedistrict
                          )
                        : null
                    }
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    placeholder="Select District"
                    isDisabled={!formData.collegestate}
                    isSearchable
                    // isClearable
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>Taluka:</strong>
                  </label>
                  <Select
                    name="collegetaluka"
                    options={talukas}
                    value={
                      formData.collegetaluka
                        ? states.find(
                            (option) => option.value === formData.collegetaluka
                          )
                        : null
                    }
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    placeholder="Select Taluka"
                    isDisabled={!formData.collegedistrict}
                    isSearchable
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>City:</strong>
                  </label>
                  <Select
                    name="collegecity"
                    options={cities}
                    value={
                      formData.collegecity
                        ? states.find(
                            (option) => option.value === formData.collegecity
                          )
                        : null
                    }
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    isDisabled={!formData.collegetaluka}
                    placeholder="Select City"
                    isSearchable
                  />
                </div>

                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>College Pincode:</strong>
                  </label>
                  <input
                    type="integer"
                    name="collegepincode"
                    placeholder="Enter your collge pincode "
                    className={`form-control ${
                      error ? "is-invalid" : ""
                    }  rounded-3 shadow-sm`}
                    value={formData.collegepincode}
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    maxLength={6}
                    required
                  />
                  {validationMessages.collegepincode && (
                    <small className="text-danger">
                      {validationMessages.collegepincode}
                    </small>
                  )}
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>Email:</strong>
                  </label>
                  <input
                    type="email"
                    name="collegeemail"
                    className="form-control"
                    value={formData.collegeemail}
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    placeholder="Enter your Email"
                    required
                  />
                  {/* Display error message here */}
                  {validationMessages.collegeemail && (
                    <small className="text-danger">
                      {validationMessages.collegeemail}
                    </small>
                  )}
                </div>
                <div className="col-md-6">
                  <label className="fw-medium">
                    <strong>College Phone Number:</strong>
                  </label>
                  <input
                    type="text"
                    name="collegephoneno"
                    className="form-control"
                    value={formData.collegephoneno}
                    onChange={handleChange}
                    onBlur={handleBlur} // Added onBlur for validation
                    onFocus={handleFocus} // Added onFocus to clear error
                    placeholder="Enter your phone number"
                  />
                  {validationMessages.collegephoneno && (
                    <small className="text-danger">
                      {validationMessages.collegephoneno}
                    </small>
                  )}
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-12">
                  <label className="fw-medium">
                    <strong>Status:</strong>
                  </label>
                  <div>
                    <label className="ms-5 me-3 fw-medium">
                      <input
                        type="radio"
                        name="collegestatus"
                        value="Autonomous"
                        checked={formData.collegestatus === "Autonomous"}
                        onChange={handleChange}
                        required
                      />
                      <strong> Autonomous</strong>
                    </label>
                    <label className="ms-5 fw-medium ">
                      <input
                        type="radio"
                        name="collegestatus"
                        className="me-1"
                        value="Non-Autonomous"
                        checked={formData.collegestatus === "Non-Autonomous"}
                        onChange={handleChange}
                      />
                      <strong>Non-Autonomous</strong>
                    </label>
                  </div>
                </div>
              </div>
            </fieldset>
            <fieldset className="row mb-4 border border-dark-subtle p-4 rounded">
              <CollegeCourseForm
                onCourseDataChange={handleCourseDataChange}
                formsErrors={formsErrors}
              />
            </fieldset>
            <fieldset className="row mb-4 border border-dark-subtle p-4 rounded">
              <PersonForm
                onPersonDataChange={handlePersonDataChange}
                formErrors={formErrors}
              />
            </fieldset>
            {/* {error && (
              <div
                className="alert alert-danger py-2 text-center font-weight-medium w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                {error}
              </div>
            )} */}
            {successMessage && (
              // <p style={{ color: "green" }}>{successMessage}</p>
              <div
                className="success  py-2 text-center font-weight-medium w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                {successMessage}
              </div>
            )}

            <div className="row d-flex justify-content-center">
              <div className="col-md-12 text-center">
                {/* <button
                  type="submit"
                  className="btn btn-primary ps-5 pe-5 mb-5 "
                  disabled={error || Object.values(validationMessages).some((msg) => msg) ||
                    (Array.isArray(formErrors) && formErrors.some((errorObj) => Object.values(errorObj).some((msg) => msg))) || // Person-specific form errors
                    (Array.isArray(formsErrors) && formsErrors.some((errorObj) => Object.values(errorObj).some((msg) => msg))) // Course-specific form errors
                   } // Disable if error or any validation message exists
                  >
                  <strong> Submit</strong>
                </button>
                 {/* Error Message if there are validation errors */}
                {/* {Object.values(validationMessages).some((msg) => msg) && (
      <div className="alert alert-danger mt-3">
        <strong>Error!</strong> Please fix the highlighted issues before submitting.
      </div>
    )} */}

                <button
                  type="submit"
                  className="btn btn-primary ps-5 pe-5 mb-5"
                  disabled={
                    // Check if formData has any empty or invalid fields
                    (() => {
                      const emptyFields = Object.entries(formData).some(
                        ([key, value]) => {
                          if (typeof value === "string" && !value.trim()) {
                            console.log(
                              `Empty string found in formData for key: ${key}`
                            );
                            return true;
                          }
                          if (value === null || value === undefined) {
                            console.log(
                              `Null or undefined value found in formData for key: ${key}`
                            );
                            return true;
                          }
                          return false;
                        }
                      );
                      console.log("Empty fields in formData:", emptyFields);
                      return emptyFields;
                    })() ||
                    // Check for validation errors in validationMessages
                    (() => {
                      const validationErrors = Object.values(
                        validationMessages
                      ).some((msg) => msg);
                      console.log(
                        "Validation errors in validationMessages:",
                        validationErrors
                      );
                      return validationErrors;
                    })() ||
                    // Check if formErrors contains errors
                    (() => {
                      const formErrorPresent =
                        Array.isArray(formErrors) &&
                        formErrors.some((errorObj) =>
                          Object.values(errorObj).some((msg) => msg)
                        );
                      console.log("Form errors:", formErrorPresent);
                      return formErrorPresent;
                    })() ||
                    // Check if formsErrors (course-specific errors) contains any errors
                    (() => {
                      const courseErrors =
                        Array.isArray(formsErrors) &&
                        formsErrors.some((errorObj) =>
                          Object.values(errorObj).some((msg) => msg)
                        );
                      console.log("Course-specific errors:", courseErrors);
                      return courseErrors;
                    })() ||
                    // Check if courseData is an array and has valid entries
                    (() => {
                      const isArray = Array.isArray(courseData);
                      const courseDataValid = isArray && courseData.length > 0;
                      console.log("CourseData is an array:", isArray);
                      console.log("Is courseData valid?", courseDataValid);
                      return !courseDataValid; // Disable button if courseData is empty
                    })()
                  }
                >
                  <strong> Submit</strong>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CollegeInformation;
