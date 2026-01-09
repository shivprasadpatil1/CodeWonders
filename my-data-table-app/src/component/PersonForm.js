import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
const PersonForm = ({ onPersonDataChange }) => {
  const [forms, setForms] = useState([
    {
      collegepersonname: "",
      collegepersondesignation: "",
      collegepersonmobileno: "",
      collegepersonemail: "",
    },
  ]);
  const [loading, setLoading] = useState({ designation: true });
  const [formErrors, setFormErrors] = useState([]);
  const [persondesignation, setPersonDesignation] = useState([]);
  // Fetch designations from the backend
  useEffect(() => {
    const fetchDesignation = async () => {
      setLoading((prev) => ({ ...prev, designation: true }));
      try {
        const response = await axios.get(
          "http://localhost:3000/api/designation/get"
        );
        setPersonDesignation(
          response.data.map((designation) => ({
            value: designation.designationname,
            label: designation.designationname,
          }))
        );
      } catch (error) {
        console.error("Error fetching designation:", error);
      } finally {
        setLoading((prev) => ({ ...prev, designation: false }));
      }
    };
    fetchDesignation();
  }, []);
  // Pass form data to parent
  useEffect(() => {
    // Call the parent callback and pass both the forms and the formErrors
    onPersonDataChange(forms, formErrors);
  }, [forms, formErrors, onPersonDataChange]);
  
  // Validate fields
  const validateField = (collegepersonname, value, index) => {
    const errors = [...formErrors];
    if (!errors[index]) errors[index] = {};
    switch (collegepersonname) {
      case "collegepersonname":
        const nameRegex = /^[A-Za-z\s]+$/; // Only letters and spaces allowed
        if (!value.trim()) {
          errors[index].collegepersonname = "Name is required.";
        } else if (!nameRegex.test(value)) {
          errors[index].collegepersonname =
            "Name can only contain letters and spaces.";
        } else if (value.length < 2) {
          errors[index].collegepersonname =
            "Name must be at least 2 characters.";
        } else {
          delete errors[index].collegepersonname;
        }
        break;
      case "collegepersondesignation":
        if (!value) {
          errors[index].collegepersondesignation = "Designation is required.";
        } else {
          delete errors[index].collegepersondesignation;
        }
        break;
      case "collegepersonmobileno":
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value)) {
          errors[index].collegepersonmobileno =
            "Mobile number must be 10 digits.";
        } else {
          delete errors[index].collegepersonmobileno;
        }
        break;
      case "collegepersonemail":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errors[index].collegepersonemail = "Enter a valid email address.";
        } else {
          delete errors[index].collegepersonemail;
        }
        break;
      default:
        break;
    }
    setFormErrors(errors);
  };
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedForms = forms.map((form, i) =>
      i === index ? { ...form, [name]: value } : form
    );
    setForms(updatedForms);
    onPersonDataChange(updatedForms);
    validateField(name, value, index);
  };
  const handleAddForm = () => {
    const newForm = {
      collegepersonname: "",
      collegepersondesignation: "",
      collegepersonmobileno: "",
      collegepersonemail: "",
    };
    setForms([...forms, newForm]);
    onPersonDataChange([...forms, newForm]);
  };
  const handleRemoveForm = (index) => {
    const updatedForms = forms.filter((_, i) => i !== index);
    const updatedErrors = formErrors.filter((_, i) => i !== index);
    setForms(updatedForms);
    setFormErrors(updatedErrors);
    onPersonDataChange(updatedForms);
  };
  const handleBlur = (index, e) => {
    const { name, value } = e.target;
    validateField(name, value, index); // Trigger validation when the input loses focus
  };
  const handleFocus = (index, e) => {
    const { name } = e.target;
    // Clear error message when the field is focused again
    const errors = [...formErrors];
    if (errors[index] && errors[index][name]) {
      delete errors[index][name];
    }
    setFormErrors(errors); // Update the error state
  };
  const handleMobileChange = (index, e) => {
    // Allow only numeric input
    const value = e.target.value.replace(/[^0-9]/g, "");
    handleChange(index, { target: { name: "collegepersonmobileno", value } });
  };
  return (
    <div className="container col-md-12 ">
      <h2 className="d-flex justify-content-center pt-5 text-primary mb-5">
        College Person Details
      </h2>
      <div className="pt-0">
        {forms.map((form, index) => (
          <div key={index} className="mb-3">
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor={`name-${index}`} className="form-label fw-bold">
                  College Person Name:
                </label>
                <input
                  type="text"
                  name="collegepersonname"
                  value={form.collegepersonname}
                  onChange={(e) => {
                    const { value } = e.target;
                    const regex = /^[a-zA-Z\s]*$/;
                    if (regex.test(value)) {
                      handleChange(index, e);
                    } else {
                      const newErrors = { ...formErrors };
                      newErrors[index] = {
                        ...newErrors[index],
                        collegepersonname:
                          "Please enter only letters and spaces.",
                      };
                      setFormErrors(newErrors);
                    }
                  }}
                  onBlur={(e) => handleBlur(index, e)}
                  onFocus={(e) => handleFocus(index, e)}
                  className="form-control"
                  placeholder="Enter person's name"
                  required
                />
                {formErrors[index]?.collegepersonname && (
                  <div className="text-danger">
                    {formErrors[index].collegepersonname}
                  </div>
                )}
              </div>
              <div className="col-md-6 mb-3">
                <label
                  htmlFor={`designation-${index}`}
                  className="form-label fw-bold"
                >
                  College Person Designation:
                </label>
                <select
                  name="collegepersondesignation"
                  value={form.collegepersondesignation}
                  onChange={(e) => handleChange(index, e)}
                  // onBlur={(e) => handleBlur(index, e)} // onBlur triggers handleBlur
                  // onFocus={(e) => handleFocus(index, e)} // onFocus triggers handleFocus
                  className="form-select"
                  required
                  disabled={loading.designation}
                >
                  <option value="">Select Designation</option>

                  {loading.designation ? (
                    <option>Loading designations...</option>
                  ) : (
                    persondesignation.map((designation) => (
                      <option key={designation.value} value={designation.value}>
                        {designation.label}
                      </option>
                    ))
                  )}
                </select>
                {formErrors[index]?.collegepersondesignation && (
                  <div className="text-danger">
                    {formErrors[index].collegepersondesignation}
                  </div>
                )}
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label
                  htmlFor={`mobile-${index}`}
                  className="form-label fw-bold"
                >
                  College Person Mobile Number:
                </label>
                <input
                  type="text"
                  name="collegepersonmobileno"
                  value={form.collegepersonmobileno}
                  onChange={(e) => handleMobileChange(index, e)} // Changed to handleMobileChange
                  onBlur={(e) => handleBlur(index, e)} // onBlur triggers handleBlur
                  onFocus={(e) => handleFocus(index, e)} // onFocus triggers handleFocus
                  className="form-control"
                  placeholder="Enter mobile number"
                  required
                  maxLength="10" // Restrict input length to 10 characters
                />
                {formErrors[index]?.collegepersonmobileno && (
                  <div className="text-danger">
                    {formErrors[index].collegepersonmobileno}
                  </div>
                )}
              </div>
              <div className="col-md-6 mb-3">
                <label
                  htmlFor={`email-${index}`}
                  className="form-label fw-bold"
                >
                  College Person Email:
                </label>
                <input
                  type="email"
                  name="collegepersonemail"
                  value={form.collegepersonemail}
                  onChange={(e) => handleChange(index, e)}
                  onBlur={(e) => handleBlur(index, e)} // onBlur triggers handleBlur
                  onFocus={(e) => handleFocus(index, e)} // onFocus triggers handleFocus
                  className="form-control"
                  placeholder="Enter email address"
                  required
                />
                {formErrors[index]?.collegepersonemail && (
                  <div className="text-danger">
                    {formErrors[index].collegepersonemail}
                  </div>
                )}
              </div>
            </div>
            {/* Show "Remove" button only if it's not the first form */}
            {index > 0 && (
              <div className="text-end">
                <button
                  type="button"
                  onClick={() => handleRemoveForm(index)}
                  className="btn btn-danger"
                  style={{
                    color: "white",
                    fontSize: "18px",
                    border: "none",
                    backgroundColor: "transparent",
                    padding: "0",
                  }}
                >
                  ❌
                </button>
              </div>
            )}
          </div>
        ))}
        {/* Add form button */}
        <div className="d-flex justify-content-end">
          <button
            type="button"
            onClick={handleAddForm}
            className="btn btn-white px-3 me-3 text-success"
            data-bs-toggle="tooltip"
            title="Add Person"
          >
            <FontAwesomeIcon
              icon={faPlus}
              className="me-2 fs-3 custom-light-green"
            />
          </button>
        </div>
      </div>
    </div>
  );
};
export default PersonForm;
