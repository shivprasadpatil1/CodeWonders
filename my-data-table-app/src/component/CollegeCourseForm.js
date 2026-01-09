import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";

const Coursecollege = ({ onCourseDataChange }) => {
  const [formDataList, setFormDataList] = useState([
    {
      collegecoursename: "",
      collegecourseduration: "",
      internshipapplicability: false,
      internshipduration: "",
      studentintake: "",
      collegecoursehodname: "",
      collegecoursehodno: "",
      collegecoursehodemail: "",
    },
  ]);

  const [loading, setLoading] = useState({ courseNames: true });
  const [formsErrors, setFormsErrors] = useState({});
  const [courseNames, setCourseNames] = useState([]);

  useEffect(() => {
    onCourseDataChange(formDataList,formsErrors);
  }, [formDataList,formsErrors, onCourseDataChange]);

  // Fetch courses from the backend
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading((prev) => ({ ...prev, courses: true }));
      try {
        const response = await axios.get("http://localhost:3000/api/courses/get");
        setCourseNames(
          response.data.map((course) => ({
            value: course.collegecoursename,
            label: course.collegecoursename,
          }))
        );
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading((prev) => ({ ...prev, courses: false }));
      }
    };

    fetchCourses();
  }, []);

  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const updatedFormDataList = [...formDataList];
    updatedFormDataList[index] = {
      ...updatedFormDataList[index],
      [name]: value,
    };

    // validateForm(updatedFormDataList, index); 

    setFormDataList(updatedFormDataList);
    onCourseDataChange(updatedFormDataList);
  };

  const handleRadioChange = (e, index, value) => {
    const updatedFormDataList = [...formDataList];
    updatedFormDataList[index].internshipapplicability = value === "true"; // true/false, not "Yes"/"No"

    // validateForm(updatedFormDataList, index); --

    setFormDataList(updatedFormDataList);
    onCourseDataChange(updatedFormDataList);
  };

  const handleAddAnother = () => {
    const newForm = {
      collegecoursename: "",
      collegecourseduration: "",
      internshipapplicability: false,
      internshipduration: "",
      studentintake: "",
      collegecoursehodname: "",
      collegecoursehodno: "",
      collegecoursehodemail: "",
    };
    const updatedFormDataList = [...formDataList, newForm];
    setFormDataList(updatedFormDataList);
    onCourseDataChange(updatedFormDataList);
  };

  const handleRemoveForm = (index) => {
    const updatedFormDataList = formDataList.filter((_, i) => i !== index);
    setFormDataList(updatedFormDataList);
    onCourseDataChange(updatedFormDataList);
  };

  const handleBlur = (e, index) => {
    const { name } = e.target;
    validateField(formDataList, index, name);
  };
  const handleFocus = (e, index) => {
    const { name } = e.target;
    setFormsErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[`${name}-${index}`];
      return updatedErrors;
    });
  };

  const validateField = (updatedFormDataList, index, fieldName) => {
    const errors = {};
    if (fieldName === "collegecoursename") {
      if (!updatedFormDataList[index].collegecoursename) {
        errors[`collegecoursename-${index}`] = "Course Name is required.";
      }
    } else if (fieldName === "collegecourseduration") {
      if (!updatedFormDataList[index].collegecourseduration) {
        errors[`collegecourseduration-${index}`] = "Duration is required.";
      } else if (
        updatedFormDataList[index].collegecourseduration < 1 ||
        updatedFormDataList[index].collegecourseduration > 5
      ) {
        errors[`collegecourseduration-${index}`] = "Invalid duration.";
      }
    } else if (fieldName === "studentintake") {
      if (!updatedFormDataList[index].studentintake) {
        errors[`studentintake-${index}`] = "Student Intake is required.";
      } else if (updatedFormDataList[index].studentintake <= 0) {
        errors[`studentintake-${index}`] = "Student Intake must be greater than 0.";
      }
    } else if (fieldName === "collegecoursehodname") {
      if (!updatedFormDataList[index].collegecoursehodname) {
        errors[`collegecoursehodname-${index}`] = "Dept. HOD Name is required.";
      }
    } else if (fieldName === "collegecoursehodno") {
      const phoneRegex = /^\d{10}$/;
      if (!updatedFormDataList[index].collegecoursehodno) {
        errors[`collegecoursehodno-${index}`] = "Dept. HOD No is required.";
      } else if (!phoneRegex.test(updatedFormDataList[index].collegecoursehodno)) {
        errors[`collegecoursehodno-${index}`] = "HOD No must be a 10-digit number with no characters.";
      }
    } else if (fieldName === "collegecoursehodemail") {
      if (!updatedFormDataList[index].collegecoursehodemail) {
        errors[`collegecoursehodemail-${index}`] = "Dept. HOD Email is required.";
      } else if (!/\S+@\S+\.\S+/.test(updatedFormDataList[index].collegecoursehodemail)) {
        errors[`collegecoursehodemail-${index}`] = "Invalid email format.";
      }
    }
    setFormsErrors((prevErrors) => ({
      ...prevErrors,
      ...errors,
    }));
  };

  return (
    <div className="col-md-12 min-vh-40 pt-5">
      <div className="pt-0">
        <h2 className="mb-5 text-center text-primary">
          College Course Information
        </h2>
        <div>
          {formDataList.map((formData, index) => (
            <div key={index}>
              <div className="row">
                <div className="col-md-6 md-3">
                  <label htmlFor={`collegecoursename-${index}`} className="form-label">
                    <strong>Course Name:</strong>
                  </label>
                  <select
                    id={`collegecoursename-${index}`}
                    name="collegecoursename"
                    className="form-select"
                    value={formData.collegecoursename}
                    onChange={(e) => handleChange(e, index)}
                    // onBlur={(e) => handleBlur(e, index)}
                    // onFocus={(e) => handleFocus(e, index)}
                    required
                  >
                    <option value="">Select Course</option>
                    {courseNames.length > 0 ? (
                      courseNames.map((course) => (
                        <option key={course.value} value={course.value}>
                          {course.label}
                        </option>
                      ))
                    ) : (
                      <option>Loading courses...</option>
                    )}
                  </select>
                  {formsErrors[`collegecoursename-${index}`] && (
                    <div className="text-danger">
                      {formsErrors[`collegecoursename-${index}`]}
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor={`collegecourseduration-${index}`}
                    className="form-label"
                  >
                    <strong>Duration (in years):</strong>
                  </label>
                  <input
                    type="text"
                    id={`collegecourseduration-${index}`}
                    name="collegecourseduration"
                    className="form-control"
                    value={formData.collegecourseduration}
                    onChange={(e) => {
                      const { value } = e.target;
                      if (/^\d*$/.test(value) && (value === "" || (parseInt(value) >= 1 && parseInt(value) <= 5))) {
                        handleChange(e, index);
                      }
                    }}
                    required
                    onBlur={(e) => handleBlur(e, index)}
                    onFocus={(e) => handleFocus(e, index)}
                  />
                  {formsErrors[`collegecourseduration-${index}`] && (
                    <div className="text-danger">
                      {formsErrors[`collegecourseduration-${index}`]}
                    </div>
                  )}
                </div>
              </div>
              <div className="mb-2">
                <label className="form-label">
                  <strong>Internship Applicability:</strong>
                </label>
                <div>
                  <input
                    type="radio"
                    id={`internshipYes-${index}`}
                    name={`internship-${index}`}
                    value="true"
                    checked={formData.internshipapplicability === true}
                    onChange={(e) => handleRadioChange(e, index, "true")}
                    className="custom-radio"
                  />
                  <label htmlFor={`internshipYes-${index}`} className="ms-2">
                    <strong>Yes</strong>
                  </label>
                  <input
                    type="radio"
                    id={`internshipNo-${index}`}
                    name={`internship-${index}`}
                    value="false"
                    checked={formData.internshipapplicability === false}
                    onChange={(e) => handleRadioChange(e, index, "false")}
                    className="custom-radio ms-3"
                  />
                  <label htmlFor={`internshipNo-${index}`} className="ms-2">
                    <strong>No</strong>
                  </label>
                </div>
              </div>
              {formData.internshipapplicability && (
                <>
                  <div className="row mb-2">
                    <div className="col-md-6">
                      <label
                        htmlFor={`internshipduration-${index}`}
                        className="form-label"
                      >
                        <strong>Internship Duration (in months):</strong>
                      </label>
                      <input
                        type="number"
                        id={`internshipduration-${index}`}
                        name="internshipduration"
                        className="form-control"
                        value={formData.internshipduration}
                        onChange={(e) => handleChange(e, index)}
                        onBlur={(e) => handleBlur(e, index)}
                        onFocus={(e) => handleFocus(e, index)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label
                        htmlFor={`studentintake-${index}`}
                        className="form-label"
                      >
                        <strong>Student Intake:</strong>
                      </label>
                      <input
                        type="number"
                        id={`studentintake-${index}`}
                        name="studentintake"
                        className="form-control"
                        value={formData.studentintake}
                        onChange={(e) => handleChange(e, index)}
                        onBlur={(e) => handleBlur(e, index)}
                        onFocus={(e) => handleFocus(e, index)}
                        required
                      />
                      {formsErrors[`studentintake-${index}`] && (
                        <div className="text-danger">
                          {formsErrors[`studentintake-${index}`]}
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
              <div className="row mb-4">
                <div className="col-md-6">
                  <label
                    htmlFor={`collegecoursehodname-${index}`}
                    className="form-label"
                  >
                    <strong>Dept. HOD Name:</strong>
                  </label>
                  <input
                    type="text"
                    id={`collegecoursehodname-${index}`}
                    name="collegecoursehodname"
                    className="form-control"
                    value={formData.collegecoursehodname}
                    onChange={(e) => {
                      const { value } = e.target;
                      if (/^[a-zA-Z\s]*$/.test(value)) {
                        handleChange(e, index);
                      }
                    }}
                    onBlur={(e) => handleBlur(e, index)}
                    onFocus={(e) => handleFocus(e, index)}
                    required
                  />
                  {formsErrors[`collegecoursehodname-${index}`] && (
                    <div className="text-danger">
                      {formsErrors[`collegecoursehodname-${index}`]}
                    </div>
                  )}
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor={`collegecoursehodno-${index}`}
                    className="form-label"
                  >
                    <strong>Dept. HOD No:</strong>
                  </label>
                  <input
                    type="text"
                    id={`collegecoursehodno-${index}`}
                    name="collegecoursehodno"
                    className="form-control"
                    value={formData.collegecoursehodno}
                    onChange={(e) => {
                      const { value } = e.target;
                      if (/^\d{0,10}$/.test(value)) {
                        handleChange(e, index);
                        setFormsErrors((prev) => ({
                          ...prev,
                          [`collegecoursehodno-${index}`]: "",
                        }));
                      } else {
                        setFormsErrors((prev) => ({
                          ...prev,
                          [`collegecoursehodno-${index}`]: "Only 10 digits are allowed.",
                        }));
                      }
                    }}
                    onBlur={(e) => handleBlur(e, index)}
                    onFocus={(e) => handleFocus(e, index)}
                    required
                  />
                  {formsErrors[`collegecoursehodno-${index}`] && (
                    <div className="text-danger">
                      {formsErrors[`collegecoursehodno-${index}`]}
                    </div>
                  )}
                </div>
              </div>
              <div className="mb-4">
                <label
                  htmlFor={`collegecoursehodemail-${index}`}
                  className="form-label"
                >
                  <strong>Dept. HOD Email:</strong>
                </label>
                <input
                  type="email"
                  id={`collegecoursehodemail-${index}`}
                  name="collegecoursehodemail"
                  className="form-control"
                  value={formData.collegecoursehodemail}
                  onChange={(e) => handleChange(e, index)}
                  onBlur={(e) => handleBlur(e, index)}
                  onFocus={(e) => handleFocus(e, index)}
                  required
                />
                {formsErrors[`collegecoursehodemail-${index}`] && (
                  <div className="text-danger">
                    {formsErrors[`collegecoursehodemail-${index}`]}
                  </div>
                )}
              </div>
              {index >0 && (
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
        </div>
        <div className="d-flex justify-content-end">
          <button
            type="button"
            onClick={handleAddAnother}
            className="btn btn-white px-3 me-3 text-success"
            data-bs-toggle="tooltip"
            title="Add Extra CollegeCourseForm information"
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
export default Coursecollege;







