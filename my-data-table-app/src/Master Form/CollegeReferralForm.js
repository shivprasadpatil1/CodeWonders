import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const CollegeReferralForm = () => {
  const [formData, setFormData] = useState({
    collegereferencepersonname: "",
    collegereferencepersongender: "",
    collegereferencepersonemail: "",
    collegereferencepersonmobileno: "",
    collegereferencepersonalternatemobileno: "",
    collegereferencepersoncollegename: "",
    collegereferencepersondepartmentname: "",
    collegereferencepersonotherinformation: "",
  });
  const [colleges, setColleges] = useState([]);

  const [originalReferralData, setOriginalReferralData] = useState({});
  const [collegeReferrals, setCollegeReferrals] = useState([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [isChecking, setIsChecking] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/college/all")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setColleges(data);
        } else {
          console.error("Invalid data format, expected an array of colleges.");
        }
      })
      .catch((error) => {
        console.error("Error fetching colleges:", error);
      });
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!formData.collegereferencepersonname.trim())
      newErrors.collegereferencepersonname = "Name is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.collegereferencepersonemail.trim())
      newErrors.collegereferencepersonemail = "Email is required.";
    else if (!emailRegex.test(formData.collegereferencepersonemail))
      newErrors.collegereferencepersonemail = "Invalid email format.";
    const mobNoRegex = /^[0-9]{10}$/;
    if (!formData.collegereferencepersonmobileno.trim()) {
      newErrors.collegereferencepersonmobileno = "Mobile number is required.";
    } else if (!mobNoRegex.test(formData.collegereferencepersonmobileno)) {
      newErrors.collegereferencepersonmobileno =
        "Mobile number must be 10 digits.";
    }

    if (
      formData.collegereferencepersonalternatemobileno &&
      !mobNoRegex.test(formData.collegereferencepersonalternatemobileno)
    )
      newErrors.collegereferencepersonalternatemobileno =
        "Alternate number must be 10 digits.";
    if (!formData.collegereferencepersoncollegename.trim())
      newErrors.collegereferencepersoncollegename = "Please select a college.";
    if (!formData.collegereferencepersondepartmentname.trim())
      newErrors.collegereferencepersondepartmentname =
        "Department name is required.";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Check for mobile numbers with more than 10 digits
    if (
      name === "collegereferencepersonmobileno" ||
      name === "collegereferencepersonalternatemobileno"
    ) {
      if (value.length > 10) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "Mobile number must not exceed 10 digits.",
        }));
        setMessage("Please fix the errors in the form.");
        return;
      } else {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "",
        }));
        setMessage("");
      }

      if (value.length < 10) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "Mobile number must be 10 digits.",
        }));
        setMessage("Please fix the errors in the form.");
        return;
      }

      // Check if the value matches the original value, skip existence check
      if (value === originalReferralData[name]) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "",
        }));
        setMessage("");
        return;
      }

      setIsChecking(true);
      fetch(
        `/api/college-referral/check-details?${
          name === "collegereferencepersonmobileno" ? "phone" : "altPhone"
        }=${value}`
      )
        .then((response) => response.json())
        .then((data) => {
          const newErrors = {};
          if (
            (name === "collegereferencepersonmobileno" && data.phoneExists) ||
            (name === "collegereferencepersonalternatemobileno" &&
              data.altPhoneExists)
          ) {
            newErrors[name] = "Mobile number already exists.";
          } else {
            newErrors[name] = ""; // Clear the error if number doesn't exist
          }
          setErrors(newErrors);
          setMessage(
            Object.keys(newErrors).some((key) => newErrors[key])
              ? "Please fix the errors in the form."
              : ""
          );
          setIsChecking(false);
        })
        .catch((error) => {
          setMessage("An error occurred while checking details.");
          setIsChecking(false);
        });
    } else if (name === "collegereferencepersonemail") {
      // Check if the email is in the correct format
      const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
      if (!emailRegex.test(value)) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "Please enter a valid Gmail address.",
        }));
        setMessage("Please fix the errors in the form.");
        return;
      }

      if (value === originalReferralData[name]) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: "",
        }));
        setMessage("");
        return;
      }

      setIsChecking(true);
      fetch(`/api/college-referral/check-details?email=${value}`)
        .then((response) => response.json())
        .then((data) => {
          const newErrors = {};
          if (data.emailExists) {
            newErrors[name] = "Email already exists.";
          } else {
            newErrors[name] = ""; // Clear the error if email doesn't exist
          }
          setErrors(newErrors);
          setMessage(
            Object.keys(newErrors).some((key) => newErrors[key])
              ? "Please fix the errors in the form."
              : ""
          );
          setIsChecking(false);
        })
        .catch((error) => {
          setMessage("An error occurred while checking details.");
          setIsChecking(false);
        });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      setMessage("Please fix the errors in the form.");
      return;
    }
    fetch("/api/college-referral/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => response.json())
      .then((data) => {
        setCollegeReferrals([data, ...collegeReferrals]);
        setFormData({
          collegereferencepersonname: "",
          collegereferencepersongender: "",
          collegereferencepersonemail: "",
          collegereferencepersonmobileno: "",
          collegereferencepersonalternatemobileno: "",
          collegereferencepersoncollegename: "",
          collegereferencepersondepartmentname: "",
          collegereferencepersonotherinformation: "",
        });
        setMessage("Referral successfully added!");
        navigate("/CollegeReferralTable");
        setTimeout(() => {
          setMessage("");
        }, 1000);
      })
      .catch((error) => {
        setMessage("An error occurred: " + error.message);
        setTimeout(() => {
          setMessage("");
        }, 1000);
      });
  };
  const isFormValid = () => {
    const errors = validate();
    return (
      !isChecking &&
      Object.keys(errors).length === 0 &&
      Object.values(formData).every((value) => value?.trim() !== "")
    );
  };
  // console.log("Errors:", errors);
  // console.log("isFormValid:", isFormValid());

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-6">
        <div
          className="card shadow-lg p-5 rounded-4"
          style={{ backgroundColor: "#F9F9F9" }}
        >
          <h2 className="text-center mb-4 font-weight-bold text-primary">
            College Referral Form
          </h2>
          <form onSubmit={handleSubmit}>
            {/* First Row */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersonname"
                  value={formData.collegereferencepersonname}
                  onChange={handleChange}
                />
                {errors.collegereferencepersonname && (
                  <small className="text-danger">
                    {errors.collegereferencepersonname}
                  </small>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Gender</label>
                <select
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersongender"
                  value={formData.collegereferencepersongender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Second Row */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersonemail"
                  value={formData.collegereferencepersonemail}
                  onChange={handleChange}
                />
                {errors.collegereferencepersonemail && (
                  <small className="text-danger">
                    {errors.collegereferencepersonemail}
                  </small>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Mobile Number</label>
                <input
                  type="text"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersonmobileno"
                  value={formData.collegereferencepersonmobileno}
                  onChange={handleChange}
                />
                {errors.collegereferencepersonmobileno && (
                  <small className="text-danger">
                    {errors.collegereferencepersonmobileno}
                  </small>
                )}
              </div>
            </div>
            {/* Third Row */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Alternate Mobile Number</label>
                <input
                  type="text"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersonalternatemobileno"
                  value={formData.collegereferencepersonalternatemobileno}
                  onChange={handleChange}
                />
                {errors.collegereferencepersonalternatemobileno && (
                  <small className="text-danger">
                    {errors.collegereferencepersonalternatemobileno}
                  </small>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">College Name</label>
                <select
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersoncollegename"
                  value={formData.collegereferencepersoncollegename}
                  onChange={handleChange}
                >
                  <option value="">Select College</option>
                  {colleges.map((college, index) => (
                    <option key={index} value={college.collegename}>
                      {college.collegename}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Fourth Row */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Department Name</label>
                <input
                  type="text"
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersondepartmentname"
                  value={formData.collegereferencepersondepartmentname}
                  onChange={handleChange}
                />
                {errors.collegereferencepersondepartmentname && (
                  <small className="text-danger">
                    {errors.collegereferencepersondepartmentname}
                  </small>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Other Information</label>
                <textarea
                  className="form-control form-control-lg rounded-3 shadow-sm"
                  name="collegereferencepersonotherinformation"
                  value={formData.collegereferencepersonotherinformation}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="d-flex justify-content-center mt-4">
              <button
                type="submit"
                className="btn btn-primary w-50"
                disabled={
                  Object.values(errors).some((error) => error !== "") ||
                  !isFormValid()
                }
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CollegeReferralForm;
