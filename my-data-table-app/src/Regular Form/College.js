import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import Creatable from "react-select/creatable";
import Coursescollege from "./Coursecollege";
import PersonCollege from "./PersonCollege";
import Select from 'react-select'

function College() {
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
    collegephoneno: "",
    collegepincode: "",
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

  const [colleges, setColleges] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [talukas, setTalukas] = useState([]);
  const [cities, setCities] = useState([]);
  const [personData, setPersonData] = useState([]);
  const [courseData, setCourseData] = useState([]);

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
      const response = await axios.get("/api/college/all");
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
      const response = await fetch("/api/university/get");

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
      const response = await fetch("/api/country/get");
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
            `/api/state/country/${selectedCountry.value}`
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
    fetchStates(); // Trigger fetching states whenever the selected country changes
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
              `/api/district/state/${selectedState.value}`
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
              `/api/taluka/district/${selectedDistrict.value}`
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
              `/api/villagecity/taluka/${selectedTaluka.value}`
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

  const handleSelectChange = (selectedOption, actionMeta) => {
    const { name } = actionMeta;
    setFormData({
      ...formData,
      [name]: selectedOption ? selectedOption.value : "",
    });

    if (name === "collegecountry") {
      setStates([]);
      setDistricts([]);
      setTalukas([]);
      setCities([]);
    }
    if (name === "collegestate") {
      setDistricts([]);
      setTalukas([]);
      setCities([]);
    }
    if (name === "collegedistrict") {
      setTalukas([]);
      setCities([]);
    }
    if (name === "collegetaluka") {
      setCities([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mobile Number validation: Only allow 10 digits
    if (name === "collegephoneno") {
      if (!/^\d{0,13}$/.test(value)) {
        setValidationMessages({
          ...validationMessages,
          collegephoneno: "Phone number should be up to 13 digits.",
        });
        return;
      } else {
        setValidationMessages({
          ...validationMessages,
          collegephoneno: "",
        });
      }
    }

    // Pincode validation: Only allow 6 digits
    if (name === "collegepincode") {
      if (!/^\d{0,6}$/.test(value)) {
        setValidationMessages({
          ...validationMessages,
          collegepincode: "Pincode should be 6 digits.",
        });
        return;
      } else {
        setValidationMessages({
          ...validationMessages,
          collegepincode: "",
        });
      }
    }

    setFormData({ ...formData, [name]: value });
  };

  const handlePersonDataChange = (data) => {
    setPersonData(data);
  };

  const handleCourseDataChange = (data) => {
    setCourseData(data);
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
        "/api/college/create",
        submissionData
      );
      console.log("Form submitted successfully:", response.data);
    } catch (error) {
      console.error("Error submitting form:", error);
      // Log the error response to see details
      console.error("Error details:", error.response?.data || error.message);
    }
  };

  return (
    <div className="container col-md-10  mt-5">
        
      <form onSubmit={handleSubmit} className="shadow px-5 mb-5 rounded">
      
        <h2 className="d-flex justify-content-center pt-5">College Information</h2>

        <div className="row  mb-3">
          <div className="col-12 pt-5">
            <label className="fw-medium form-label"><strong>College Name:</strong></label>
            <Creatable
              name="collegename"
              options={colleges}
              value={colleges.find(
                (option) => option.value === formData.collegename
              )}
              onChange={handleSelectChange}
              placeholder="Select College"
              isSearchable
              isClearable
              required
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="fw-medium"><strong>University:</strong></label>
            <Select
              name="university"
              options={universities}
              value={universities.find(
                (option) => option.value === formData.university
              )}
              onChange={handleSelectChange}
              placeholder="Select University"
              isSearchable
              isClearable
              
            />
          </div>

          <div className="col-md-6">
            <label className="fw-medium"><strong>Campus:</strong></label>
            <input
              type="text"
              name="collegecampus"
              className="form-control"
              placeholder="Enter your Campus name"
              value={formData.collegecampus}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-12">
            <label className="fw-medium"><strong>College Address:</strong></label>
            <input
              type="text"
              name="collegeaddress"
              className="form-control"
              value={formData.collegeaddress}
              onChange={handleChange}
              placeholder="Enter your College Address"
              required
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="fw-medium"><strong>College Country:</strong></label>
            <Select
              name="collegecountry"
              options={countries}
              value={countries.find(
                (option) => option.value === formData.collegecountry
              )}
              onChange={handleSelectChange}
              placeholder="Select Country"
              isSearchable
              isClearable
              
            />
          </div>

          <div className="col-md-6">
            <label className="fw-medium"><strong>College State:</strong></label>
            <Select
              name="collegestate"
              options={states}
              value={states.find(
                (option) => option.value === formData.collegestate
              )}
              onChange={handleSelectChange}
              placeholder="Select State"
              isSearchable
              isClearable
              
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="fw-medium"><strong>District:</strong></label>
            <Select
              name="collegedistrict"
              options={districts}
              value={districts.find(
                (option) => option.value === formData.collegedistrict
              )}
              onChange={handleSelectChange}
              placeholder="Select District"
              isSearchable
              isClearable
              
            />
          </div>

          <div className="col-md-6">
            <label className="fw-medium"><strong>Taluka:</strong></label>
            <Select
              name="collegetaluka"
              options={talukas}
              value={talukas.find(
                (option) => option.value === formData.collegetaluka
              )}
              onChange={handleSelectChange}
              placeholder="Select Taluka"
              isSearchable
              isClearable
              
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="fw-medium"><strong>City:</strong></label>
            <Select
              name="collegecity"
              options={cities}
              value={cities.find(
                (option) => option.value === formData.collegecity
              )}
              onChange={handleSelectChange}
              placeholder="Select City"
              isSearchable
              isClearable
              
            />
          </div>

          <div className="col-md-6">
            <label className="fw-medium"><strong>College Pincode:</strong></label>
            <input
              type="text"
              name="collegepincode"
              placeholder="Enter your collge pincode "
              className="form-control"
              value={formData.collegepincode}
              onChange={handleChange}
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
            <label className="fw-medium"><strong>Email:</strong></label>
            <input
              type="email"
              name="collegeemail"
              className="form-control"
              value={formData.collegeemail}
              onChange={handleChange}
              placeholder="Enter your Email"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="fw-medium"><strong>College Phone Number:</strong></label>
            <input
              type="text"
              name="collegephoneno"
              className="form-control"
              value={formData.collegephoneno}
              onChange={handleChange}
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
            <label className="fw-medium"><strong>Status:</strong></label>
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
        <Coursescollege onCourseDataChange={handleCourseDataChange} />
         <PersonCollege onPersonDataChange={handlePersonDataChange} />
        <div className="row d-flex justify-content-center">
          <div className="col-md-12 text-center">
            <button type="submit" className="btn btn-primary ps-5 pe-5 mb-5 ">
            <strong> Submit</strong>
            </button>
          </div>
        </div>
       
      </form>
     
      </div>
    
  );
}

export default College;