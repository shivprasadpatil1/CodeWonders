import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const TrainingPathForm = () => {
  const [formData, setFormData] = useState({
    trainingpathtitle: "",
    trainingpathid: "",
    trainingpathsyllabus: null,
    trainingpathduration: "",
    trainingpathschedule: "",
    trainingpathcategories: [],
    trainingpathfees: "",
    trainingpathrevisionid: "",
    trainingpathrevisiondate: "",
  });
  const [categories, setCategories] = useState([]);
  const [existingTitles, setExistingTitles] = useState([]);
  const [existingIds, setExistingIds] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [syllabusFileName, setSyllabusFileName] = useState("");
  const [errors, setErrors] = useState({});

  // Fetch categories from backend
  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/category/get");
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setErrorMessage("Failed to fetch categories.");
    }
  };

  // Fetch existing titles and IDs from backend for validation
  const fetchExistingTitlesAndIds = async () => {
    try {
      const titlesResponse = await fetch(
        "http://localhost:300/api/training-path/titles"
      );
      const idsResponse = await fetch(
        "http://localhost:3000/api/training-path/ids"
      );
      const titlesData = await titlesResponse.json();
      const idsData = await idsResponse.json();

      setExistingTitles(titlesData);
      setExistingIds(idsData);
    } catch (error) {
      console.error("Error fetching existing titles and IDs:", error);
      setErrorMessage("Failed to fetch existing titles and IDs.");
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchExistingTitlesAndIds();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, DOC, and DOCX files are allowed!");
      return;
    }

    setFormData({ ...formData, trainingpathsyllabus: file });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "trainingpathcategories" && type === "checkbox") {
      const updatedCategories = checked
        ? [...formData.trainingpathcategories, value]
        : formData.trainingpathcategories.filter(
            (categoryId) => categoryId !== value
          );
      setFormData({ ...formData, [name]: updatedCategories });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    // Validate the specific field
    validateField(name, value);
  };

  const handleFocus = (e) => {
    const { name } = e.target;
    // When focus is on a field, clear the error related to that field
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    // Validate on blur
    if (name === "trainingpathid") {
      if (!value.trim()) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          trainingpathid: "Training Path ID is required.",
        }));
      } else if (!/^\d+$/.test(value)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          trainingpathid: "Training Path ID must be a number.",
        }));
      }
    } else if (name === "trainingpathduration") {
      if (!value.trim()) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          trainingpathduration: "Training Path Duration is required.",
        }));
      } else if (!/^\d+$/.test(value)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          trainingpathduration: "Training Path Duration must be a number.",
        }));
      }
    } else if (name === "trainingpathrevisionid") {
      if (!value.trim()) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          trainingpathrevisionid: "Training Path Revision ID is required.",
        }));
      } else if (!/^\d+$/.test(value)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          trainingpathrevisionid: "Training Path Revision ID must be a number.",
        }));
      }
    }
  };

  const isFormValid = () => {
    // Check if all fields are filled
    return (
      Object.values(formData).every((value) => value !== "") &&
      Object.values(errors).every((error) => !error)
    );
  };

  const validateField = (name, value) => {
    let error = "";

    if (name === "trainingpathtitle") {
      if (!value.trim()) {
        error = "Training Path Title is required.";
      } else if (existingTitles.includes(value.trim())) {
        error = "Training Path Title already exists.";
      }
    }

    if (name === "trainingpathsyllabus") {
      if (!value) {
        error = "Please select a file for the syllabus.";
      }
    }

    if (name === "trainingpathschedule") {
      if (!value.trim()) {
        error = "Training Path Schedule is required.";
      }
    }

    if (name === "trainingpathfees") {
      if (!value) {
        error = "Training Path Fees is required.";
      } else if (isNaN(value) || value <= 0) {
        error = "Fees must be a positive number.";
      }
    }

    if (name === "trainingpathrevisiondate") {
      if (!value) {
        error = "Training Path Revision Date is required.";
      }
    }

    if (name === "trainingpathid") {
      if (!value.trim()) {
        error = "Training Path ID is required.";
      } else if (!/^\d+$/.test(value)) {
        error = "Training Path ID must be a number.";
      } else if (existingIds.includes(value.trim())) {
        error = "Training Path ID already exists.";
      }
    } else if (name === "trainingpathduration") {
      if (!value.trim()) {
        error = "Training Path Duration is required.";
      } else if (!/^\d+$/.test(value)) {
        error = "Training Path Duration must be a number.";
      }
    } else if (name === "trainingpathrevisionid") {
      if (!value.trim()) {
        error = "Training Path Revision ID is required.";
      } else if (!/^\d+$/.test(value)) {
        error = "Training Path Revision ID must be a number.";
      }
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: error,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Perform validation on all fields before submission
    const formIsValid = Object.values(errors).every((error) => error === "");

    if (!formIsValid) {
      alert("Please fix the errors before submitting.");
      return;
    }

    // Create FormData object to append the fields
    const formDataToSend = new FormData();

    // Append regular form fields (excluding the syllabus file)
    for (const key in formData) {
      if (formData[key] !== "" && key !== "trainingpathsyllabus") {
        formDataToSend.append(key, formData[key]);
      }
    }

    // Append the syllabus file (this field should match the backend 'trainingpathsyllabus' name)
    formDataToSend.append(
      "trainingpathsyllabus",
      formData.trainingpathsyllabus
    );

    try {
      const response = await fetch("http://localhost:3000/api/training-path/add", {
        method: "POST",
        body: formDataToSend, // Send the form data with the file
      });

      if (!response.ok) {
        throw new Error("Failed to submit the form");
      }

      const data = await response.json();
      console.log("Form submitted successfully:", data);

      // Reset the form after successful submission
      setFormData({
        trainingpathtitle: "",
        trainingpathid: "",
        trainingpathsyllabus: null,
        trainingpathduration: "",
        trainingpathschedule: "",
        trainingpathcategories: [],
        trainingpathfees: "",
        trainingpathrevisionid: "",
        trainingpathrevisiondate: "",
      });

      setSyllabusFileName(""); // Clear the syllabus file name
      setErrors({}); // Clear errors
      setIsSubmitted(true); // Show success message
    } catch (error) {
      console.error("Error submitting the form:", error);
      setErrorMessage("Form submission failed. Please try again.");
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-lg p-5 rounded-4"
        style={{
          maxWidth: "800px",
          width: "100%",
          minHeight: "700px",
        }}
      >
        <div className="text-center mb-4">
          <h2 className="text-primary">Training Path Form</h2>
        </div>

        <div className="mb-3">
          {isSubmitted && (
            <div className="alert alert-success" role="alert">
              Form submitted successfully!
            </div>
          )}

          {errorMessage && (
            <div className="alert alert-danger" role="alert">
              {errorMessage}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="mb-3 row">
            <label
              htmlFor="trainingpathtitle"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Title:
            </label>
            <div className="col-sm-8">
              <input
                type="text"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathtitle ? "is-invalid" : ""
                }`}
                id="trainingpathtitle"
                name="trainingpathtitle"
                value={formData.trainingpathtitle}
                onChange={(e) => {
                  handleChange(e);
                  validateField("trainingpathtitle", e.target.value); // Real-time validation
                }}
                onFocus={handleFocus} // Clear error on focus
                onBlur={(e) => {
                  validateField("trainingpathtitle", e.target.value); // Validate on blur
                }}
                required
              />
              {errors.trainingpathtitle && (
                <div className="invalid-feedback">
                  {errors.trainingpathtitle}
                </div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label
              htmlFor="trainingpathid"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path ID:
            </label>
            <div className="col-sm-8">
              <input
                type="text"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathid ? "is-invalid" : ""
                }`}
                id="trainingpathid"
                name="trainingpathid"
                value={formData.trainingpathid}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
              />
              {errors.trainingpathid && (
                <div className="invalid-feedback">{errors.trainingpathid}</div>
              )}
            </div>
          </div>
          <div className="mb-3 row">
            <label
              htmlFor="trainingpathsyllabus"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Syllabus:
            </label>
            <div className="col-sm-8">
              <input
                type="file"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathsyllabus ? "is-invalid" : ""
                }`}
                id="trainingpathsyllabus"
                name="trainingpathsyllabus"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  handleFileChange(e);
                  validateField("trainingpathsyllabus", e.target.files[0]); // Validate file
                }}
                onBlur={(e) => {
                  validateField("trainingpathsyllabus", e.target.files[0]); // Validate on blur
                }}
                style={{ fontSize: "16px" }}
                required
              />
              {errors.trainingpathsyllabus && (
                <div className="invalid-feedback">
                  {errors.trainingpathsyllabus}
                </div>
              )}
              {syllabusFileName && (
                <small className="form-text text-muted">
                  Selected File: {syllabusFileName}
                </small>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label
              htmlFor="trainingpathduration"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Duration:
            </label>
            <div className="col-sm-8">
              <input
                type="text"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathduration ? "is-invalid" : ""
                }`}
                id="trainingpathduration"
                name="trainingpathduration"
                value={formData.trainingpathduration}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
              />
              {errors.trainingpathduration && (
                <div className="invalid-feedback">
                  {errors.trainingpathduration}
                </div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label
              htmlFor="trainingpathschedule"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Schedule:
            </label>
            <div className="col-sm-8">
              <input
                type="text"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathschedule ? "is-invalid" : ""
                }`}
                id="trainingpathschedule"
                name="trainingpathschedule"
                value={formData.trainingpathschedule}
                onChange={(e) => {
                  handleChange(e);
                  validateField("trainingpathschedule", e.target.value); // Validate field
                }}
                onBlur={(e) =>
                  validateField("trainingpathschedule", e.target.value)
                } // Validate on blur
                onFocus={handleFocus}
                required
              />
              {errors.trainingpathschedule && (
                <div className="invalid-feedback">
                  {errors.trainingpathschedule}
                </div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label
              htmlFor="trainingpathfees"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Fees:
            </label>
            <div className="col-sm-8">
              <input
                type="number"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathfees ? "is-invalid" : ""
                }`}
                id="trainingpathfees"
                name="trainingpathfees"
                value={formData.trainingpathfees}
                onChange={(e) => {
                  handleChange(e);
                  validateField("trainingpathfees", e.target.value); // Validate field
                }}
                onBlur={(e) =>
                  validateField("trainingpathfees", e.target.value)
                } // Validate on blur
                onFocus={handleFocus}
                required
              />
              {errors.trainingpathfees && (
                <div className="invalid-feedback">
                  {errors.trainingpathfees}
                </div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label
              htmlFor="trainingpathrevisionid"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Revision ID:
            </label>
            <div className="col-sm-8">
              <input
                type="text"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathrevisionid ? "is-invalid" : ""
                }`}
                id="trainingpathrevisionid"
                name="trainingpathrevisionid"
                value={formData.trainingpathrevisionid}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
              />
              {errors.trainingpathrevisionid && (
                <div className="invalid-feedback">
                  {errors.trainingpathrevisionid}
                </div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label
              htmlFor="trainingpathrevisiondate"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Revision Date:
            </label>
            <div className="col-sm-8">
              <input
                type="date"
                className={`form-control form-control-lg rounded-3 shadow-sm ${
                  errors.trainingpathrevisiondate ? "is-invalid" : ""
                }`}
                id="trainingpathrevisiondate"
                name="trainingpathrevisiondate"
                value={formData.trainingpathrevisiondate}
                onChange={(e) => {
                  handleChange(e);
                  validateField("trainingpathrevisiondate", e.target.value); // Validate field
                }}
                onBlur={(e) =>
                  validateField("trainingpathrevisiondate", e.target.value)
                } // Validate on blur
                onFocus={handleFocus}
                required
                style={{ fontSize: "16px" }}
              />
              {errors.trainingpathrevisiondate && (
                <div className="invalid-feedback">
                  {errors.trainingpathrevisiondate}
                </div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label
              htmlFor="trainingpathcategories"
              className="col-sm-4 col-form-label font-weight-bold"
            >
              Training Path Category:
            </label>
            <div className="col-sm-8">
              {categories.map((category, idx) => (
                <div className="form-check" key={idx}>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={`category-${idx}`}
                    name="trainingpathcategories"
                    value={category.categoryname}
                    onChange={handleChange}
                    checked={formData.trainingpathcategories.includes(
                      category.categoryname
                    )}
                  />
                  <label
                    className="form-check-label"
                    htmlFor={`category-${idx}`}
                  >
                    {category.categoryname}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="d-flex justify-content-center mt-4">
            <button
              type="submit"
              className="btn btn-primary px-4 py-2"
              disabled={!isFormValid()} // Disable button if form is not valid
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TrainingPathForm;
