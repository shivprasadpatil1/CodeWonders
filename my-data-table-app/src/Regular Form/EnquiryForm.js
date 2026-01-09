"use client";

import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import axios from "axios";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    middlename: "",
    lastname: "",
    email: "",
    gender: "",
    dob: "",
    address: "",
    countryname: "",
    statename: "",
    districtname: "",
    talukaname: "",
    villagecityname: "",
    pincode: "",
    mobileno: "",
    alternatemobileno: "",
    familyDetails: [
      {
        familyfirstname: "",
        familymiddlename: "",
        familylastname: "",
        relation: "",
        occupation: "",
        familymobileno: "",
        familyalternatemobileno: "",
      },
    ],
    qualification: "",
    collegecoursename: "",
    grade: "",
    enddate: "",
    collegecity: "",
    collegename: "",
    interns: [
      {
        companyname: "",
        internshipduration: "",
        technology: "",
        otherdetails: "",
      },
    ],
    trainingcategories: [],
    categoriesratings: {},
    trainingbatch: "",
    trainingreference: [],
  });
  // State for categories fetched from the backend
  const [categories, setCategories] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [states, setStates] = useState([]);
  const [countries, setCountries] = useState([]);
  const [districts, setDistricts] = useState([]); // List of districts
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState({ collegename: "" });
  const [talukas, setTalukas] = useState([]); // State to store talukas
  const [villageCities, setVillageCities] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [courseList, setCourseList] = useState([]); // State to hold fetched course
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState({ cities: false });
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); // State to store success message
  const [errorMessage, setErrorMessage] = useState(""); // State to store error message

  // Handle input change and validate college name
  const handleSearchChange = (e) => {
    const value = e.target.value;

    // Update form data with new input value
    setFormData((prev) => ({
      ...prev,
      collegename: value,
    }));

    // Clear error when user types
    setError((prevError) => ({
      ...prevError,
      collegename: "", // Reset collegename error on every change
    }));

    // If there's a selected college city and user is typing in college name
    if (formData.collegecity && value) {
      // Filter colleges based on selected city and entered college name
      const filteredSuggestions = colleges.filter(
        (college) =>
          college.collegecity.toLowerCase() ===
            formData.collegecity.toLowerCase() &&
          college.collegename.toLowerCase().includes(value.toLowerCase())
      );

      // Check if entered college name already exists in the filtered suggestions
      const collegeExists = filteredSuggestions.some(
        (college) => college.collegename.toLowerCase() === value.toLowerCase()
      );

      if (collegeExists) {
        // College name exists, set error message
        setError((prevError) => ({
          ...prevError,
          collegename: "College name already exists", // Show error for duplicate college name
        }));
      } else {
        // Clear the error if the college name is valid (not duplicated)
        setError((prevError) => ({
          ...prevError,
          collegename: "",
        }));
      }

      // Update the suggestions for colleges and show them
      setColleges(filteredSuggestions);
      setShowSuggestions(true); // Show suggestions
    } else {
      // If no city is selected or input is empty, clear suggestions and hide dropdown
      setColleges([]);
      setShowSuggestions(false);
    }

    // Validate if college name is empty
    if (!value) {
      setError((prevError) => ({
        ...prevError,
        collegename: "College name is required", // Show error for empty input
      }));
    }
  };

  const handleCheckboxChange = (category) => {
    setFormData((prevState) => {
      const isChecked = prevState.trainingcategories.includes(category);
      // Remove category from the trainingcategories array if unchecked
      const updatedCategories = isChecked
        ? prevState.trainingcategories.filter((cat) => cat !== category)
        : [...prevState.trainingcategories, category];
      // Remove the rating if the category is unchecked
      const updatedRatings = { ...prevState.categoriesratings };
      if (!isChecked) {
        delete updatedRatings[category]; // Remove rating for unchecked category
      }
      return {
        ...prevState,
        trainingcategories: updatedCategories,
        categoriesratings: updatedRatings,
      };
    });
  };

  const handleRatingChange = (category, rating) => {
    setFormData((prevState) => ({
      ...prevState,
      categoriesratings: {
        ...prevState.categoriesratings,
        [category]: parseInt(rating), // Store the rating as an integer
      },
    }));
  };

  //validation for email
  const validateEmail = (email) => {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
  };

  // Validation regex for mobile numbers (India-based example)
  const validateMobileNumber = (mobile) => /^[6-9]\d{9}$/.test(mobile);

  const mobileNumberRegex = /^[6-9]\d{9}$/;

  //Handle Change
  const handleChange = (e, index = null, familyIndex = null) => {
    const { name, value, type, checked } = e.target;

    // Update the form data
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Validation for standalone pincode
    if (name === "pincode") {
      const pincodeRegex = /^[1-9][0-9]{5}$/; // Pincode must be 6 digits and not start with 0
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        pincode:
          pincodeRegex.test(value) || value === ""
            ? ""
            : "Please enter a valid 6-digit pincode.",
      }));
    }
    // Update the form data
    setFormData((prevData) => {
      if (familyIndex !== null) {
        // Update family-related data
        const updatedFamily = [...prevData.familyDetails];
        updatedFamily[familyIndex] = {
          ...updatedFamily[familyIndex],
          [name]: value,
        };
        return { ...prevData, familyDetails: updatedFamily };
      } else if (index !== null) {
        // Update interns array data
        const updatedInterns = [...prevData.interns];
        updatedInterns[index] = {
          ...updatedInterns[index],
          [name]: value,
        };
        return { ...prevData, interns: updatedInterns };
      } else {
        // Update standalone fields
        return { ...prevData, [name]: value };
      }
    });

    // Validate mobile number fields
    if (
      [
        "mobileno",
        "alternatemobileno",
        "familymobileno",
        "familyalternatemobileno",
      ].includes(name)
    ) {
      const isMobileValid = validateMobileNumber(value) || value === "";

      setFormErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };

        if (familyIndex !== null) {
          // Handle family-specific errors
          updatedErrors[`family${familyIndex}_${name}`] = isMobileValid
            ? ""
            : "Please enter a valid mobile number (10 digits starting with 6-9).";
        } else {
          // Handle other mobile number errors
          updatedErrors[name] = isMobileValid
            ? ""
            : "Please enter a valid mobile number (10 digits starting with 6-9).";
        }

        return updatedErrors;
      });

      if (isMobileValid) {
        checkExistence(name, value, familyIndex);
      }
    }

    // Validate email or mobile number (same logic as before)
    if (name === "email") {
      const isValidEmail = validateEmail(value);
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        email: isValidEmail ? "" : "Please enter a valid email address.",
      }));

      if (isValidEmail) {
        checkExistence("email", value);
      }
    }

    if (
      name === "mobileno" ||
      name === "alternatemobileno" ||
      name === "familymobileno" ||
      name === "familyalternatemobileno"
    ) {
      const isMobileValid = mobileNumberRegex.test(value) || value === ""; // Check validity or allow empty
      setFormErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };

        if (familyIndex !== null) {
          // Handle family-specific mobile number validation
          updatedErrors[`family${familyIndex}_${name}`] = isMobileValid
            ? ""
            : "Please enter a valid mobile number (10 digits starting with 6-9).";
        } else {
          // Handle general mobile number validation
          updatedErrors[name] = isMobileValid
            ? ""
            : "Please enter a valid mobile number (10 digits starting with 6-9).";
        }

        return updatedErrors;
      });

      // If the mobile number is valid, check for existence in the database
      if (isMobileValid) {
        checkExistence(name, value, familyIndex);
      }
    }

    // Internship Duration validation (integer only)
    if (name === "internshipduration") {
      const isInteger = /^\d+$/.test(value); // Regex to check if value is an integer

      // Set error message if value is not an integer
      if (!isInteger && value !== "") {
        setFormErrors((prevErrors) => ({
          ...prevErrors,
          internshipduration: "Please enter a valid integer for duration.",
        }));
      } else {
        setFormErrors((prevErrors) => ({
          ...prevErrors,
          internshipduration: "", // Clear error if input is valid
        }));
      }
    }

    // Country, State, District, Taluka name validations
    if (
      name === "countryname" ||
      name === "statename" ||
      name === "districtname" ||
      name === "talukaname"
    ) {
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        [name]: value ? "" : `Please select a ${name.replace("name", "")}.`,
      }));
    }

    if (type === "checkbox") {
      // Handle trainingreference checkboxes
      if (["whatsapp", "instagram", "friends", "college"].includes(name)) {
        setFormData((prevFormData) => {
          const trainingreference = checked
            ? [...prevFormData.trainingreference, name] // Add the name if checked
            : prevFormData.trainingreference.filter((item) => item !== name); // Remove the name if unchecked

          return { ...prevFormData, trainingreference };
        });
      }
      // Handle courses checkboxes
      else if (name === "courses") {
        setFormData((prevFormData) => ({
          ...prevFormData,
          courses: {
            ...prevFormData.courses,
            [value]: checked, // Update the checkbox value for courses
          },
        }));
      }

      // Handle familyDetails checkboxes
      else if (name.startsWith("familyDetails")) {
        setFormData((prevFormData) => {
          const updatedFamilyDetails = [...prevFormData.familyDetails];
          updatedFamilyDetails[familyIndex] = {
            ...updatedFamilyDetails[familyIndex],
            [value]: checked, // Update the family reference based on the checkbox
          };
          return { ...prevFormData, familyDetails: updatedFamilyDetails };
        });
      }
    }

    // Handle updates to interns array
    else if (index !== null && Array.isArray(formData?.interns)) {
      setFormData((prevFormData) => {
        const updatedInterns = [...prevFormData.interns];
        updatedInterns[index] = {
          ...updatedInterns[index],
          [name]: value,
        };
        return { ...prevFormData, interns: updatedInterns };
      });
    }

    // Handle updates for familyDetails fields (non-checkbox)
    else if (familyIndex !== null && Array.isArray(formData?.familyDetails)) {
      setFormData((prevFormData) => {
        const updatedFamilyDetails = [...prevFormData.familyDetails];
        updatedFamilyDetails[familyIndex] = {
          ...updatedFamilyDetails[familyIndex],
          [name]: value,
        };
        return { ...prevFormData, familyDetails: updatedFamilyDetails };
      });
    }

    // Handle other fields (non-checkbox) directly
    else {
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value,
      }));
    }

    // If the field is the course name, find the selected course object
    if (name === "collegecoursename") {
      const selectedCourse = courseList.find((course) => course.id === value);
      if (selectedCourse) {
        setFormData((prev) => ({
          ...prev,
          [name]: selectedCourse.collegecoursename, // Store only the course name
          courseId: selectedCourse.id, // Optionally, store the ID as well if needed
        }));
      }
      if (name === "collegename") {
        console.log("College Name typed: ", value); // Log the manually typed college name
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const checkExistence = (field, value, familyIndex = null) => {
    const url = new URL("http://localhost:3000/api/interns/check-details");
    url.searchParams.append(field, value);

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then((data) => {
        setFormErrors((prevErrors) => {
          const updatedErrors = { ...prevErrors };

          // Handle family-related existence checks
          if (familyIndex !== null) {
            if (field === "familymobileno") {
              updatedErrors[`family${familyIndex}_familymobileno`] =
                data.familymobilenoExists
                  ? "This family mobile number already exists."
                  : ""; // Clear error if no issue
            }

            if (field === "familyalternatemobileno") {
              updatedErrors[`family${familyIndex}_familyalternatemobileno`] =
                data.familyalternatemobilenoExists
                  ? "This family alternate mobile number already exists."
                  : ""; // Clear error if no issue
            }
          } else {
            // Handle general existence checks
            if (field === "mobileno") {
              updatedErrors.mobileno = data.mobilenoExists
                ? "This mobile number already exists."
                : ""; // Clear error if no issue
            }

            if (field === "alternatemobileno") {
              updatedErrors.alternatemobileno = data.alternatemobilenoExists
                ? "This alternate mobile number already exists."
                : ""; // Clear error if no issue
            }

            if (field === "email") {
              updatedErrors.email = data.emailExists
                ? "This email already exists."
                : ""; // Clear error if no issue
            }
          }

          return updatedErrors;
        });
      })
      .catch((error) => {
        console.error("Error during API call:", error);
      });
  };

  //Handle Blur
  const handleBlur = (e) => {
    const { name, value } = e.target;

    // Update the form errors dynamically based on field name
    setFormErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value ? "" : `Please select a ${name.replace("name", "")}.`,
    }));
  };

  // Function to handle adding another intern form
  const handleAddAnother = (formType) => {
    if (formType === "interns") {
      setFormData((prevData) => ({
        ...prevData,
        interns: [
          ...prevData.interns,
          {
            companyname: "",
            internshipduration: "",
            technology: "",
            otherdetails: "",
          },
        ],
      }));
    } else if (formType === "familyDetails") {
      setFormData((prevData) => ({
        ...prevData,
        familyDetails: [
          ...prevData.familyDetails,
          {
            familyfirstname: "",
            familymiddlename: "",
            familylastname: "",
            relation: "",
            occupation: "",
            familymobileno: "",
            familyalternatemobileno: "",
          },
        ],
      }));
    }
  };

  // Function to handle removing a specific intern form
  const handleRemove = (index, formType) => {
    setFormData((prevData) => {
      if (formType === "interns") {
        return {
          ...prevData,
          interns: prevData.interns.filter((_, i) => i !== index),
        };
      } else if (formType === "familyDetails") {
        return {
          ...prevData,
          familyDetails: prevData.familyDetails.filter((_, i) => i !== index),
        };
      }
      return prevData;
    });
  };

  // Handle suggestion click
  const handleSuggestionClick = (fieldName, value) => {
    // Update the relevant field in formData
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    // Handle logic for collegename (specific actions)
    if (fieldName === "collegename") {
      setSearchTerm(value); // Update input value for College Name
      setShowSuggestions(false); // Hide the suggestions dropdown

      // Clear the collegename error when a suggestion is clicked
      setError((prevError) => ({
        ...prevError,
        collegename: "", // Clear collegename error
      }));
    }

    // Handle logic for other fields (villagecityname, collegecity, taluka, etc.)
    else if (fieldName === "villagecityname" || fieldName === "collegecity") {
      setShowSuggestions(false); // Hide suggestions for city fields
    } else if (fieldName === "taluka") {
      setSuggestions([]); // Clear suggestions for taluka field
    }
  };

  // Fetch categories from the backend when the component mounts
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/category/get"); // Adjust API URL as necessary
        const data = await response.json();
        setCategories(data); // Assuming the response is an array of category names or objects
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // Fetch courses from the backend
  useEffect(() => {
    async function fetchCourses() {
      try {
        const response = await axios.get("http://localhost:3001/courses/get"); // Adjust the URL as per your API
        setCourseList(response.data); // Store the entire course object
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    }

    fetchCourses();
  }, []);

  //fetch backend all locations
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Fetch countries
        const responseCountries = await fetch(
          "http://localhost:3001/country/get"
        );
        if (!responseCountries.ok) {
          throw new Error("Network response was not ok");
        }
        const countriesData = await responseCountries.json();
        console.log("Fetched countries:", countriesData);
        setCountries(countriesData);

        if (formData.countryname) {
          const selectedCountry = countriesData.find(
            (country) => country.countryname === formData.countryname
          );
          if (!selectedCountry) {
            console.error("Country not found");
            setStates([]);
            setDistricts([]);
            setTalukas([]);
            setVillageCities([]);
            return;
          }

          // Fetch states based on selected country
          const responseStates = await fetch(
            `http://localhost:3000/api/state/country/${selectedCountry.id}`
          );
          if (!responseStates.ok) {
            throw new Error("Network response was not ok");
          }
          const statesData = await responseStates.json();
          console.log("Fetched states:", statesData);
          setStates(statesData);

          if (formData.statename) {
            const selectedState = statesData.find(
              (state) => state.statename === formData.statename
            );
            if (!selectedState) {
              console.error("State not found");
              setDistricts([]);
              setTalukas([]);
              setVillageCities([]);
              return;
            }

            // Fetch districts based on selected state
            const responseDistricts = await fetch(
              `http://localhost:3000/api/district/state/${selectedState.id}`
            );
            if (!responseDistricts.ok) {
              throw new Error("Network response was not ok");
            }
            const districtsData = await responseDistricts.json();
            console.log("Fetched districts:", districtsData);
            setDistricts(districtsData);

            if (formData.districtname) {
              const selectedDistrict = districtsData.find(
                (district) => district.districtname === formData.districtname
              );
              if (!selectedDistrict) {
                console.error("District not found");
                setTalukas([]);
                setVillageCities([]);
                return;
              }

              // Fetch talukas based on selected district
              const responseTalukas = await fetch(
                `http://localhost:3000/api/taluka/district/${selectedDistrict.id}`
              );
              if (!responseTalukas.ok) {
                throw new Error("Network response was not ok");
              }
              const talukasData = await responseTalukas.json();
              console.log("Fetched talukas:", talukasData);
              setTalukas(talukasData);

              if (formData.talukaname) {
                const selectedTaluka = talukasData.find(
                  (taluka) => taluka.talukaname === formData.talukaname
                );
                if (!selectedTaluka) {
                  console.error("Taluka not found");
                  setVillageCities([]);
                  return;
                }

                // Fetch village/city based on selected taluka
                const responseVillageCities = await fetch(
                  `http://localhost:3000/api/villagecity/taluka/${selectedTaluka.id}`
                );
                if (!responseVillageCities.ok) {
                  throw new Error("Network response was not ok");
                }
                const villageCitiesData = await responseVillageCities.json();
                console.log("Fetched village/city data:", villageCitiesData);
                setVillageCities(villageCitiesData);
              } else {
                setVillageCities([]);
              }
            } else {
              setTalukas([]);
              setVillageCities([]);
            }
          } else {
            setDistricts([]);
            setTalukas([]);
            setVillageCities([]);
          }
        } else {
          setStates([]);
          setDistricts([]);
          setTalukas([]);
          setVillageCities([]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to fetch data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [
    formData.countryname,
    formData.statename,
    formData.districtname,
    formData.talukaname,
  ]);

  // Fetch colleges on component mount
  useEffect(() => {
    const fetchColleges = async () => {
      setLoading(true); // Show loading indicator
      setError(""); // Clear previous error

      try {
        const response = await fetch("http://localhost:3000/api/college/all"); // Replace with your API URL

        if (!response.ok) {
          throw new Error("Failed to fetch colleges");
        }

        const data = await response.json();

        // Assume the API returns an array of objects with "id" and "collegename"
        setColleges(data);
      } catch (err) {
        console.error("Error fetching colleges:", err);
        setError(err.message || "Failed to fetch colleges.");
      } finally {
        setLoading(false); // Hide loading indicator
      }
    };

    fetchColleges();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate college name
    if (!formData.collegename) {
      setError((prevError) => ({
        ...prevError,
        collegename: "College name is required",
      }));
      return;
    }

    if (formData.collegecity) {
      const collegeExists = colleges.some(
        (college) =>
          college.collegecity.toLowerCase() ===
            formData.collegecity.toLowerCase() &&
          college.collegename.toLowerCase() ===
            formData.collegename.toLowerCase()
      );

      if (!collegeExists) {
        setError((prevError) => ({
          ...prevError,
          collegename: "Please select a valid college name from the city",
        }));
        return;
      }
    }

    // Validate form fields before submission
    const errors = {};
    if (!validateEmail(formData.email)) {
      errors.email = "Please enter a valid email address.";
    }

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setErrorMessage("Please fix the validation errors before submitting.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const submissionData = { ...formData }; // Ensure the structure matches the backend's expectation
    console.log("Sending payload: ", submissionData);

    try {
      const response = await fetch("http://localhost:3000/api/interns/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      // Show success message
      setSuccessMessage("Form submitted successfully!");
      setErrorMessage(""); // Clear any previous error messages

      // Scroll to the top
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Redirect to home page after 2 seconds
      setTimeout(() => {
        window.location.href = "/"; // Redirects to the home page
      }, 3000); // Adjust the delay as needed (2 seconds here)

      const result = await response.json();
      console.log("Server Response: ", result);
    } catch (error) {
      console.error("Error submitting form: ", error);
    }
  };

  return (
    <div className="container mt-5 vh-100 d-flex justify-content-center">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 ">
          <div className="container mt-4">
            {/* Show success or error messages */}
            {successMessage && (
              <div className="alert alert-success" role="alert">
                {successMessage}
              </div>
            )}
            {errorMessage && (
              <div className="alert alert-danger" role="alert">
                {errorMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="border p-4 rounded bg-light"
            >
              <h2 className="text-center text-primary mb-4">Enquiry Form</h2>

              <fieldset className="row mb-4 border border-dark-subtle p-4 rounded">
                <legend className="text-center mb-4 fw-bold text-primary">
                  Personal Information
                </legend>
                <div className="row mb-3">
                  <div className="col-md-4">
                    <label htmlFor="firstname" className="form-label">
                      <strong>
                        First Name<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <input
                      type="text"
                      id="firstname"
                      name="firstname"
                      className={`form-control ${
                        error.firstname ? "is-invalid" : ""
                      }`}
                      value={formData.firstname}
                      onChange={handleChange}
                      placeholder="First Name"
                      required
                    />
                  </div>

                  {/* Middle Name */}
                  <div className="col-md-4">
                    <label htmlFor="middlename" className="form-label">
                      <strong>
                        Middle Name<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <input
                      type="text"
                      id="middlename"
                      name="middlename"
                      className={`form-control ${
                        error.middlename ? "is-invalid" : ""
                      }`}
                      value={formData.middlename}
                      onChange={handleChange}
                      placeholder="Middle Name"
                      required
                    />
                  </div>

                  {/* Last Name */}
                  <div className="col-md-4">
                    <label htmlFor="lastname" className="form-label">
                      <strong>
                        Last Name<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <input
                      type="text"
                      id="lastname"
                      name="lastname"
                      className={`form-control ${
                        error.lastname ? "is-invalid" : ""
                      }`}
                      value={formData.lastname}
                      onChange={handleChange}
                      placeholder="Last Name"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">
                      <strong>
                        Email<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-control ${
                        formErrors.email ? "is-invalid" : ""
                      }`}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your Email"
                      required
                    />
                    {formErrors.email && (
                      <div className="invalid-feedback">{formErrors.email}</div>
                    )}
                  </div>

                  {/* Date of Birth */}
                  <div className="col-md-6">
                    <label htmlFor="dob" className="form-label">
                      <strong>
                        Date of Birth<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <input
                      type="date"
                      id="dob"
                      name="dob"
                      className={`form-control ${
                        error.dob ? "is-invalid" : ""
                      }`}
                      value={formData.dob}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="col-md-6">
                  <label htmlFor="mobileno" className="form-label">
                    <strong>
                      Mobile Number<span className="text-danger">*</span>
                    </strong>
                  </label>
                  <input
                    type="text"
                    id="mobileno"
                    name="mobileno"
                    className={`form-control ${
                      formErrors.mobileno ? "is-invalid" : ""
                    }`}
                    value={formData.mobileno}
                    onChange={handleChange}
                    placeholder="Enter your Mobile Number"
                    required
                  />
                  {formErrors.mobileno && (
                    <div className="invalid-feedback">
                      {formErrors.mobileno}
                    </div>
                  )}
                </div>

                {/* Alternate Mobile Number */}
                <div className="col-md-6">
                  <label htmlFor="alternatemobileno" className="form-label">
                    <strong>
                      Alternate Mobile Number
                      <span className="text-danger">*</span>
                    </strong>
                  </label>
                  <input
                    type="text"
                    id="alternatemobileno"
                    name="alternatemobileno"
                    className={`form-control ${
                      formErrors.alternatemobileno ? "is-invalid" : ""
                    }`}
                    value={formData.alternatemobileno}
                    onChange={handleChange}
                    placeholder="Enter your Alternate Mobile Number"
                    required
                  />
                  {formErrors.alternatemobileno && (
                    <div className="invalid-feedback">
                      {formErrors.alternatemobileno}
                    </div>
                  )}
                </div>

                {/* Gender */}
                <div className="mb-3 col-12">
                  <label htmlFor="gender" className="form-label">
                    <strong>Gender</strong>
                  </label>
                  <div className="d-flex justify-content-around">
                    {["male", "female", "other"].map((gender) => (
                      <div className="form-check" key={gender}>
                        <input
                          type="radio"
                          id={gender}
                          name="gender"
                          className="form-check-input"
                          value={gender}
                          checked={formData.gender === gender}
                          onChange={handleChange}
                        />
                        <label htmlFor={gender} className="form-check-label">
                          {gender.charAt(0).toUpperCase() + gender.slice(1)}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="row">
                  <div className="col-12 mb-3">
                    <label htmlFor="address" className="form-label">
                      <strong>
                        Address<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      className="form-control"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your Address"
                      required
                    ></textarea>
                  </div>
                </div>

                {/* Country dropdown */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="countryname" className="form-label">
                      <strong>
                        Country<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <select
                      id="countryname"
                      name="countryname"
                      className={`form-select ${
                        formErrors.countryname ? "is-invalid" : ""
                      }`} // Apply error class if validation fails
                      onChange={handleChange} // Handle changes in dropdown
                      onBlur={handleBlur} // Trigger validation on blur
                      value={formData.countryname} // Set the selected country in the dropdown
                    >
                      <option value="">Select Country</option>

                      {/* Display loading message while fetching */}
                      {isLoading ? (
                        <option disabled>Loading countries...</option>
                      ) : (
                        countries.map((country) => (
                          <option key={country.id} value={country.countryname}>
                            {country.countryname}
                          </option>
                        ))
                      )}
                    </select>
                    {/* Display error message if validation fails */}
                    {formErrors.countryname && (
                      <div className="invalid-feedback">
                        {formErrors.countryname}
                      </div>
                    )}
                  </div>

                  {/* State Dropdown */}
                  <div className="col-md-6">
                    <label htmlFor="statename" className="form-label">
                      <strong>
                        State<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <select
                      id="statename"
                      name="statename"
                      className={`form-select ${
                        formErrors.statename ? "is-invalid" : ""
                      }`}
                      value={formData.statename}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      disabled={!formData.countryname} // Disable state dropdown until country is selected
                    >
                      <option value="">Select State</option>
                      {formData.countryname && states.length === 0 ? (
                        <option disabled>No states available</option>
                      ) : (
                        states.map((state) => (
                          <option key={state.id} value={state.statename}>
                            {state.statename}
                          </option>
                        ))
                      )}
                    </select>
                    {formErrors.statename && (
                      <div className="invalid-feedback">
                        {formErrors.statename}
                      </div>
                    )}
                  </div>
                </div>

                {/* District Dropdown */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label htmlFor="districtname" className="form-label">
                      <strong>
                        District<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <select
                      id="districtname"
                      name="districtname"
                      className={`form-select ${
                        formErrors.districtname ? "is-invalid" : ""
                      }`}
                      value={formData.districtname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      disabled={!formData.statename} // Disable district dropdown until state is selected
                    >
                      <option value="">Select District</option>
                      {formData.statename && districts.length === 0 ? (
                        <option disabled>No districts available</option>
                      ) : (
                        districts.map((district) => (
                          <option
                            key={district.id}
                            value={district.districtname}
                          >
                            {district.districtname}
                          </option>
                        ))
                      )}
                    </select>
                    {formErrors.districtname && (
                      <div className="invalid-feedback">
                        {formErrors.districtname}
                      </div>
                    )}
                  </div>

                  {/* Taluka Dropdown */}
                  <div className="col-md-6">
                    <label htmlFor="talukaname" className="form-label">
                      <strong>
                        Taluka<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <select
                      id="talukaname"
                      name="talukaname"
                      className={`form-select ${
                        formErrors.talukaname ? "is-invalid" : ""
                      }`}
                      value={formData.talukaname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      disabled={!formData.districtname} // Disable district dropdown until state is selected
                    >
                      <option value="">Select Taluka</option>
                      {formData.talukaname && talukas.length === 0 ? (
                        <option disabled>No talukas available</option>
                      ) : (
                        talukas.map((taluka) => (
                          <option key={taluka.id} value={taluka.talukaname}>
                            {taluka.talukaname}
                          </option>
                        ))
                      )}
                    </select>
                    {formErrors.talukaname && (
                      <div className="invalid-feedback">
                        {formErrors.talukaname}
                      </div>
                    )}
                  </div>
                </div>

                {/* Village/City Autocomplete */}
                <div className="row">
                  <div className="col-md-6 position-relative">
                    <label htmlFor="villagecityname" className="form-label">
                      <strong>
                        Village/City<span className="text-danger">*</span>
                      </strong>
                    </label>
                    <input
                      type="text"
                      id="villagecityname"
                      name="villagecityname"
                      className="form-control"
                      placeholder="Enter Your Village/City Name"
                      value={formData.villagecityname}
                      onChange={(e) => {
                        handleChange(e);
                        setShowSuggestions(true); // Show suggestions when input changes
                      }}
                      onFocus={() => setShowSuggestions(true)} // Show suggestions on focus
                      required
                      autoComplete="off"
                    />
                    {/* Suggestions List */}
                    {showSuggestions && formData.talukaname && (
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
                        {villageCities.length === 0 ? (
                          <li className="p-2 text-muted">
                            No villages/cities available
                          </li>
                        ) : (
                          villageCities
                            .filter((villageCity) =>
                              villageCity.villagecityname
                                .toLowerCase()
                                .includes(
                                  formData.villagecityname.toLowerCase()
                                )
                            )
                            .map((villageCity) => (
                              <li
                                key={villageCity.id}
                                onClick={() =>
                                  handleSuggestionClick(
                                    "villagecityname",
                                    villageCity.villagecityname
                                  )
                                }
                                className="p-2 cursor-pointer"
                                style={{
                                  transition: "background-color 0.3s",
                                }}
                              >
                                {villageCity.villagecityname}
                              </li>
                            ))
                        )}
                      </ul>
                    )}
                  </div>

                  {/* Pin Code */}
                  <div className="col-md-6">
                    <label htmlFor="pincode" className="form-label">
                      <strong>Pin-code</strong>
                    </label>
                    <input
                      type="text"
                      id="pincode"
                      name="pincode"
                      className={`form-control ${
                        formErrors.pincode ? "is-invalid" : ""
                      }`}
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="Enter Your Pincode"
                    />
                    {formErrors.pincode && (
                      <div className="invalid-feedback">
                        {formErrors.pincode}
                      </div>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* Education Details */}
              <fieldset className="row mb-4 border  border-dark-subtle p-4 rounded">
                <legend className="mb-4 text-center fw-bold text-primary p-2">
                  Education Details
                </legend>

                {/* Qualifation */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="qualification" className="form-label">
                        <strong>
                          Qualification<span className="text-danger">*</span>
                        </strong>
                      </label>
                      <select
                        id="qualification"
                        name="qualification"
                        className="form-select"
                        value={formData.qualification}
                        onChange={handleChange}
                        required
                      >
                        <option>Select Qualification</option>
                        <option value="Graduation">Graduation</option>
                        <option value="Post-Graduation">Post-Graduation</option>
                      </select>
                    </div>
                  </div>

                  {/* College Course*/}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="collegecoursename" className="form-label">
                        <strong>
                          Course <span className="text-danger">*</span>
                        </strong>
                      </label>
                      <select
                        id="collegecoursename"
                        name="collegecoursename"
                        className="form-select"
                        value={formData.courseId || ""} // Use course ID as the value
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Your Course</option>
                        {courseList.length > 0 ? (
                          courseList.map((course) => (
                            <option key={course.id} value={course.id}>
                              {course.collegecoursename}
                            </option>
                          ))
                        ) : (
                          <option value="">Loading courses...</option>
                        )}
                      </select>

                      {formErrors.courses && (
                        <div className="text-danger mt-2">
                          {formErrors.courses}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Grade */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="grade" className="form-label">
                        <strong>
                          Enter Grade<span className="text-danger">*</span>
                        </strong>
                      </label>
                      <input
                        type="text"
                        id="grade"
                        name="grade"
                        className="form-control"
                        value={formData.grade}
                        onChange={handleChange}
                        placeholder="Enter Your Grade"
                        required
                      />
                    </div>
                  </div>

                  {/* Completion Date */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="enddate" className="form-label">
                        <strong>Completion Date</strong>
                      </label>
                      <input
                        id="enddate"
                        type="date"
                        name="enddate"
                        className="form-control"
                        value={formData.enddate}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                {/* College City Autocomplete */}
                <div className="row">
                  <div className="col-md-6 position-relative">
                    <label htmlFor="collegecity" className="form-label">
                      <strong>College City</strong>
                    </label>
                    <input
                      type="text"
                      id="collegecity"
                      name="collegecity"
                      className="form-control"
                      placeholder="Enter College City Name"
                      value={formData.collegecity}
                      onChange={(e) => {
                        handleChange(e);
                        setShowSuggestions(true); // Show suggestions when input changes
                      }}
                      onFocus={() => setShowSuggestions(true)} // Show suggestions on focus
                      onBlur={() =>
                        setTimeout(() => setShowSuggestions(false), 200)
                      } // Delayed hiding of suggestions
                      required
                      autoComplete="off"
                    />
                    {/* Suggestions List for College City */}
                    {showSuggestions && formData.talukaname && (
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
                        onMouseDown={(e) => e.preventDefault()} // Prevent blur on click
                      >
                        {villageCities.length === 0 ? (
                          <li className="p-2 text-muted">
                            No cities available
                          </li>
                        ) : (
                          villageCities
                            .filter((city) =>
                              city.villagecityname
                                .toLowerCase()
                                .includes(formData.collegecity.toLowerCase())
                            )
                            .map((city, index) => (
                              <li
                                key={city.id || city.value || index} // Use a unique key
                                onClick={() =>
                                  handleSuggestionClick(
                                    "collegecity",
                                    city.villagecityname
                                  )
                                }
                                className="p-2 cursor-pointer"
                                style={{
                                  transition: "background-color 0.3s",
                                }}
                              >
                                {city.villagecityname}
                              </li>
                            ))
                        )}
                      </ul>
                    )}
                  </div>

                  {/* College Name Autocomplete */}
                  <div className="col-md-6 position-relative">
                    <label htmlFor="collegename" className="form-label">
                      <strong>College Name</strong>
                    </label>
                    <input
                      type="text"
                      id="collegename"
                      name="collegename"
                      className="form-control"
                      placeholder="Enter College Name"
                      value={formData.collegename}
                      onChange={(e) => handleSearchChange(e)} // Updates formData with the new value on every keystroke
                      onFocus={() => setShowSuggestions(true)} // Shows suggestions when the input is focused
                      onBlur={() =>
                        setTimeout(() => setShowSuggestions(false), 200)
                      }
                      required
                      autoComplete="off"
                    />
                    {/* Error Message for Duplicate College Name */}
                    {error.collegename && (
                      <small className="text-danger">{error.collegename}</small>
                    )}
                    {/* Suggestions List for College Name */}
                    {showSuggestions &&
                      formData.collegecity &&
                      colleges.length > 0 && (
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
                          onMouseDown={(e) => e.preventDefault()} // Prevent blur on click
                        >
                          {colleges.length === 0 ? (
                            <li className="p-2 text-muted">
                              No colleges available
                            </li>
                          ) : (
                            colleges
                              .filter(
                                (college) =>
                                  college.collegename
                                    .toLowerCase()
                                    .includes(
                                      formData.collegename.toLowerCase()
                                    ) &&
                                  college.collegecity.toLowerCase() ===
                                    formData.collegecity.toLowerCase()
                              )
                              .map((college, index) => (
                                <li
                                  key={college.id || index}
                                  onClick={() =>
                                    handleSuggestionClick(
                                      "collegename",
                                      college.collegename
                                    )
                                  }
                                  className="p-2 cursor-pointer"
                                >
                                  {college.collegename}
                                </li>
                              ))
                          )}
                        </ul>
                      )}
                  </div>
                </div>
              </fieldset>

              {/* Internship Details */}
              <fieldset className="row mb-4 border border-dark-subtle p-4 rounded">
                <legend className="mb-3 text-center fw-bold text-primary p-2">
                  Internship Details
                </legend>

                {formData.interns.map((form, index) => (
                  <div
                    key={index}
                    className="form-section mb-2 position-relative"
                  >
                    <h4 className="text-start text-info fw-semi-bold">
                      Intern {index + 1}
                      {/* Show cross button only for forms other than the first */}
                      {index > 0 && (
                        <div className="position-absolute top-0 end-0">
                          <button
                            type="button"
                            className="p-0 border-0 bg-transparent position-relative"
                            aria-label="Close"
                            onClick={() => handleRemove(index, "interns")}
                          >
                            <i className="bi bi-x fs-1 text-danger"></i>{" "}
                            {/* Bootstrap X Icon */}
                          </button>
                        </div>
                      )}
                    </h4>

                    {/* Company Name */}
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label
                            htmlFor={`companyname-${index}`}
                            className="form-label"
                          >
                            <strong>Company Name:</strong>
                          </label>
                          <input
                            type="text"
                            id={`companyname-${index}`}
                            name="companyname"
                            className="form-control"
                            value={form.companyname}
                            onChange={(e) => handleChange(e, index)}
                            placeholder="Enter Company Name"
                          />
                        </div>
                      </div>

                      {/* Duration */}
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label
                            htmlFor={`internshipduration-${index}`}
                            className="form-label"
                          >
                            <strong>Duration:</strong>
                          </label>
                          <input
                            type="text"
                            id={`internshipduration-${index}`}
                            name="internshipduration"
                            className={`form-control ${
                              formErrors.internshipduration ? "is-invalid" : ""
                            }`} // Add 'is-invalid' class for error styling
                            value={form.internshipduration}
                            onChange={(e) => handleChange(e, index)}
                            placeholder="Enter Internship Duration"
                          />
                          {/* Display error message */}
                          {formErrors.internshipduration && (
                            <div className="invalid-feedback">
                              {formErrors.internshipduration}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Technology */}
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label
                            htmlFor={`technology-${index}`}
                            className="form-label"
                          >
                            <strong>Technology:</strong>
                          </label>
                          <input
                            type="text"
                            id={`technology-${index}`}
                            name="technology"
                            className="form-control"
                            value={form.technology}
                            onChange={(e) => handleChange(e, index)}
                            placeholder="Enter Technology"
                          />
                        </div>
                      </div>

                      {/* Other Details */}
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label
                            htmlFor={`otherdetails-${index}`}
                            className="form-label"
                          >
                            <strong>Other Details:</strong>
                          </label>
                          <input
                            type="text"
                            id={`otherdetails-${index}`}
                            name="otherdetails"
                            className="form-control"
                            value={form.otherdetails}
                            onChange={(e) => handleChange(e, index)}
                            placeholder="Enter Other Details"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add another intern button */}
                <div className="d-flex justify-content-end">
                  <button
                    type="button"
                    className="btn p-0 border-0 bg-transparent position-relative"
                    onClick={() => handleAddAnother("interns")}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title="Add Another Internship"
                  >
                    <i className="bi bi-plus fs-1 text-success"></i>{" "}
                    {/* Bootstrap Plus Icon */}
                  </button>
                </div>
              </fieldset>

              {/* Training Path*/}
              <fieldset className="row mb-3 border border-dark-subtle p-4 rounded">
                <legend className="mt-4 mb-3 text-center fw-bold text-primary  p-2">
                  Training Path Guidance
                </legend>
                <label className="mb-3 text-start fw-bold p-2 text-primary-emphasis">
                  Course Preferences
                </label>
                <div className="row">
                  {categories.map((category) => (
                    <div key={category.id} className="col-md-4 mb-4">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          id={`category-${category.id}`} // Use category.id as the id
                          className="form-check-input mb-2"
                          checked={formData.trainingcategories.includes(
                            category.categoryname
                          )} // Corrected to category.categoryname
                          onChange={() =>
                            handleCheckboxChange(category.categoryname)
                          } // Pass category.categoryname
                        />
                        <label
                          className="form-check-label mb-2"
                          htmlFor={`category-${category.id}`} // Use category.id in htmlFor
                        >
                          {category.categoryname}{" "}
                          {/* Corrected to render category.categoryname */}
                        </label>
                      </div>

                      {formData.trainingcategories.includes(
                        category.categoryname
                      ) && (
                        <div className="mt-3">
                          <label className="form-label">
                            Rate your knowledge in {category.categoryname}:
                          </label>
                          <div className="d-flex justify-content-start">
                            {[1, 2, 3, 4, 5].map((rating) => (
                              <div key={rating} className="form-check me-3">
                                <input
                                  type="radio"
                                  id={`categoriesratings-${category.categoryname}-${rating}`}
                                  name={`categoriesratings-${category.categoryname}`}
                                  value={rating}
                                  className="form-check-input mb-2"
                                  checked={
                                    formData.categoriesratings[
                                      category.categoryname
                                    ] === rating
                                  }
                                  onChange={(event) =>
                                    handleRatingChange(
                                      category.categoryname,
                                      event.target.value
                                    )
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor={`categoriesratings-${category.categoryname}-${rating}`}
                                >
                                  {rating}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Preferred Batch*/}
                <div className="row">
                  <div className="col-12">
                    <label htmlFor="trainingbatch" className="form-label">
                      <strong>Preferred Batch</strong>
                    </label>
                    <div className="d-flex justify-content-around gap-2">
                      <div className="form-check mb-0">
                        <input
                          type="radio"
                          id="morning"
                          name="trainingbatch"
                          className="form-check-input me-1"
                          value="morning"
                          checked={formData.trainingbatch === "morning"}
                          onChange={handleChange}
                        />
                        <label
                          htmlFor="morning"
                          className="form-check-label fs-6"
                        >
                          {/* Reduced font size */}
                          Morning
                        </label>
                      </div>
                      <div className="form-check mb-0">
                        <input
                          type="radio"
                          id="evening"
                          name="trainingbatch"
                          className="form-check-input me-1"
                          value="evening"
                          checked={formData.trainingbatch === "evening"}
                          onChange={handleChange}
                        />
                        <label
                          htmlFor="evening"
                          className="form-check-label fs-6"
                        >
                          {" "}
                          {/* Reduced font size */}
                          Evening
                        </label>
                      </div>
                      <div className="form-check mb-0">
                        <input
                          type="radio"
                          id="Weekend"
                          name="trainingbatch"
                          className="form-check-input me-1"
                          value="Weekend"
                          checked={formData.trainingbatch === "Weekend"}
                          onChange={handleChange}
                        />
                        <label
                          htmlFor="Weekend"
                          className="form-check-label fs-6"
                        >
                          {" "}
                          {/* Reduced font size */}
                          Weekend
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Training Reference */}
                <div className="row mb-3">
                  <div className="text-start">
                    <label htmlFor="trainingbatch" className="mt-5 form-label">
                      <strong>Training Reference</strong>
                    </label>
                  </div>
                  <div>
                    <h6 className="mt-2 mb-3 text-center fw-semi">
                      How did you hear about us?
                    </h6>
                    <div className="row mb-3">
                      <div className="col-12 col-md-3">
                        <div className="form-check mb-2">
                          <input
                            type="checkbox"
                            name="whatsapp"
                            checked={formData.trainingreference.includes(
                              "whatsapp"
                            )}
                            onChange={handleChange}
                            className="form-check-input"
                            id="whatsapp"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="whatsapp"
                          >
                            WhatsApp
                          </label>
                        </div>
                      </div>

                      <div className="col-12 col-md-3">
                        <div className="form-check mb-2">
                          <input
                            type="checkbox"
                            name="instagram"
                            checked={formData.trainingreference.includes(
                              "instagram"
                            )}
                            onChange={handleChange}
                            className="form-check-input"
                            id="instagram"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="instagram"
                          >
                            Instagram
                          </label>
                        </div>
                      </div>

                      <div className="col-12 col-md-3">
                        <div className="form-check mb-2">
                          <input
                            type="checkbox"
                            name="friends"
                            checked={formData.trainingreference.includes(
                              "friends"
                            )}
                            onChange={handleChange}
                            className="form-check-input"
                            id="friends"
                          />
                          <label className="form-check-label" htmlFor="friends">
                            Friends
                          </label>
                        </div>
                      </div>

                      <div className="col-12 col-md-3">
                        <div className="form-check mb-3">
                          <input
                            type="checkbox"
                            name="college"
                            checked={formData.trainingreference.includes(
                              "college"
                            )}
                            onChange={handleChange}
                            className="form-check-input"
                            id="college"
                          />
                          <label className="form-check-label" htmlFor="college">
                            College
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Family details */}
              <fieldset className="row mb-4 border border-dark-subtle p-4 rounded">
                <legend className="mt-2 mb-4 text-center fw-bold text-primary ">
                  Family Details
                </legend>
                {formData.familyDetails.map((family, index) => (
                  <div
                    key={index}
                    className="form-section mb-2 position-relative"
                  >
                    <h4 className="text-start text-info fw-semi-bold">
                      Family Member {index + 1}
                      {/* Show cross button only for forms other than the first */}
                      {index > 0 && (
                        <div className="position-absolute top-0 end-0">
                          <button
                            type="button"
                            className="p-0 border-0 bg-transparent position-relative"
                            aria-label="Close"
                            onClick={() => handleRemove(index, "familyDetails")}
                          >
                            <i className="bi bi-x fs-1 text-danger"></i>{" "}
                            {/* Bootstrap X Icon */}
                          </button>
                        </div>
                      )}
                    </h4>

                    {/* Family member frist name*/}
                    <div className="row  mb-3">
                      <div className="col-md-4">
                        <label htmlFor="familyfirstname" className="form-label">
                          <strong>
                            First Name<span className="text-danger">*</span>
                          </strong>
                        </label>
                        <input
                          type="text"
                          id="familyfirstname"
                          name="familyfirstname"
                          className="form-control"
                          value={family.familyfirstname}
                          onChange={(e) => handleChange(e, null, index)}
                          placeholder="First Name"
                          required
                        />
                      </div>

                      {/* Family member middle name*/}
                      <div className="col-md-4">
                        <label
                          htmlFor="familymiddlename"
                          className="form-label"
                        >
                          <strong>
                            Middle Name<span className="text-danger">*</span>
                          </strong>
                        </label>
                        <input
                          type="text"
                          id="familymiddlename"
                          name="familymiddlename"
                          className="form-control"
                          value={family.familymiddlename}
                          onChange={(e) => handleChange(e, null, index)}
                          placeholder="Middle Name"
                          required
                        />
                      </div>

                      {/* Family member last name*/}
                      <div className="col-md-4">
                        <label htmlFor="familylastname" className="form-label">
                          <strong>
                            Last Name<span className="text-danger">*</span>
                          </strong>
                        </label>
                        <input
                          type="text"
                          id="familylastname"
                          name="familylastname"
                          className="form-control"
                          value={family.familylastname}
                          onChange={(e) => handleChange(e, null, index)}
                          placeholder="Last Name"
                          required
                        />
                      </div>
                    </div>

                    {/* Family member relation */}
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="relation" className="form-label">
                            <strong>
                              Relation<span className="text-danger">*</span>
                            </strong>
                          </label>
                          <select
                            id="relation"
                            name="relation"
                            className="form-select"
                            value={family.relation}
                            onChange={(e) => handleChange(e, null, index)}
                            required
                          >
                            <option value="">Select Relation</option>
                            <option value="Father">Father</option>
                            <option value="Mother">Mother</option>
                            <option value="Brother">Brother</option>
                            <option value="Sister">Sister</option>
                            <option value="Guardian">Guardian</option>
                          </select>
                        </div>
                      </div>

                      {/* Family member occupation */}
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="occupation" className="form-label">
                            <strong>
                              Occupation<span className="text-danger">*</span>
                            </strong>
                          </label>
                          <input
                            id="occupation"
                            type="text"
                            name="occupation"
                            className="form-control"
                            placeholder="Enter Occupation"
                            value={family.occupation}
                            onChange={(e) => handleChange(e, null, index)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Family Mobile Number */}
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label
                          htmlFor={`familymobileno-${index}`}
                          className="form-label"
                        >
                          <strong>
                            Mobile Number
                            <span className="text-danger">*</span>
                          </strong>
                        </label>
                        <input
                          type="text"
                          id={`familymobileno-${index}`}
                          name="familymobileno"
                          className={`form-control ${
                            formErrors[`family${index}_familymobileno`]
                              ? "is-invalid"
                              : ""
                          }`}
                          value={family.familymobileno}
                          onChange={(e) => handleChange(e, index, index)} // Pass familyIndex here
                          placeholder="Enter Family Member's Mobile Number"
                          required
                        />
                        {formErrors[`family${index}_familymobileno`] && (
                          <div className="invalid-feedback">
                            {formErrors[`family${index}_familymobileno`]}
                          </div>
                        )}
                      </div>

                      {/* Family Alternate Mobile Number */}
                      <div className="col-md-6">
                        <label
                          htmlFor={`familyalternatemobileno-${index}`}
                          className="form-label"
                        >
                          <strong>
                            Alternate Mobile Number
                            <span className="text-danger">*</span>
                          </strong>
                        </label>
                        <input
                          type="text"
                          id={`familyalternatemobileno-${index}`}
                          name="familyalternatemobileno"
                          className={`form-control ${
                            formErrors[`family${index}_familyalternatemobileno`]
                              ? "is-invalid"
                              : ""
                          }`}
                          value={family.familyalternatemobileno}
                          onChange={(e) => handleChange(e, index, index)} // Pass familyIndex here
                          placeholder="Enter Family Member's Alternate Mobile Number"
                          required
                        />
                        {formErrors[
                          `family${index}_familyalternatemobileno`
                        ] && (
                          <div className="invalid-feedback">
                            {
                              formErrors[
                                `family${index}_familyalternatemobileno`
                              ]
                            }
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div className="d-flex justify-content-end">
                  <button
                    type="button"
                    className="btn p-0 border-0 bg-transparent position-relative"
                    onClick={() => handleAddAnother("familyDetails")}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title="Add Family Details Of Other Family Member"
                  >
                    <i className="bi bi-plus fs-1 text-success"></i>{" "}
                    {/* Bootstrap Plus Icon */}
                  </button>
                </div>
              </fieldset>

              {/* Add Sumbit Button */}
              <div className="text-center mt-4">
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryForm;
