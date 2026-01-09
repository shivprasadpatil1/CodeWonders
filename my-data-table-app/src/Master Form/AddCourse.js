import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddCourse = () => {
  const [collegecoursename, setCollegeCourseName] = useState("");
  const [courses, setCourses] = useState([]); // list of courses from the backend
  const [suggestions, setSuggestions] = useState([]); // suggestion based on input
  const [error, setError] = useState(""); // error message for duplicates or validation
  const [formError, setFormError] = useState(""); // form validation error
  const [successMessage, setSuccessMessage] = useState(""); // success message
  const [isFocused, setIsFocused] = useState(false); // input focus state
  const [loading, setLoading] = useState(false); // loading state during fetch
  const navigate = useNavigate();

  // Fetch courses from the backend
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:3000/api/courses/get");
        const data = await response.json();
        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setCollegeCourseName(value);

    const trimmedValue = value.trim();
    if (trimmedValue) {
      const filteredSuggestions = courses.filter((course) =>
        course.collegecoursename
          .toLowerCase()
          .includes(trimmedValue.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }

    // Duplicate validation
    const courseExists = courses.some(
      (course) =>
        course.collegecoursename.toLowerCase().trim() ===
        trimmedValue.toLowerCase().trim()
    );
    if (courseExists) {
      setError("This course is already added.");
    } else {
      setError("");
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setCollegeCourseName(suggestion.collegecoursename);
    setSuggestions([]);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!collegecoursename.trim()) {
      setFormError("Course name is required.");
      return;
    }

    if (error) return;

    setFormError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/courses/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ collegecoursename }),
      });

      if (response.ok) {
        setSuccessMessage("Course added successfully!");
        setCollegeCourseName("");
        setTimeout(() => navigate("/CollegeCourseTable"), 1500);
        setCourses([...courses, { collegecoursename }]);
        setSuggestions([]);
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Failed to add course.");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-4">
        <div className="card shadow-lg p-4 rounded-4">
          <h2 className="text-center mb-4 text-primary">Add Course</h2>
          <form onSubmit={handleSubmit}>
            <div
              className="mb-3 w-100 align-items-start"
              style={{ maxWidth: "400px", margin: "0 auto" }}
            >
              <label
                htmlFor="courseName"
                className="form-label "
                style={{
                  // fontSize: "18px",
                  // fontWeight: "600",
                  marginLeft: "50px",
                }}
              >
                Course Name:
              </label>
              <div className="d-flex justify-content-center">
                <input
                  type="text"
                  id="courseName"
                  className={`form-control ${
                    error ? "is-invalid" : ""
                  } form-control-lg rounded-3 shadow-sm`}
                  style={{ width: "75%", maxWidth: "400px" }} // Adjust width if needed
                  placeholder="Enter course name"
                  value={collegecoursename}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {isFocused && suggestions.length > 0 && (
                <ul
                  className="list-unstyled border rounded shadow-lg my-2"
                  style={{
                    position: "absolute",
                    backgroundColor: "white",
                    width: "100%",
                    maxHeight: "200px",
                    overflowY: "auto",
                    zIndex: "100",
                  }}
                >
                  {suggestions.map((suggestion, index) => (
                    <li
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="p-2 cursor-pointer"
                      style={{
                        transition: "background-color 0.3s",
                        cursor: "pointer",
                      }}
                    >
                      {suggestion.collegecoursename}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {error && <p className="text-danger mt-2 text-center">{error}</p>}
            {formError && (
              <p className="text-danger mt-2 text-center">{formError}</p>
            )}
            {successMessage && (
              <p className="alert alert-success mt-2 text-center">
                {successMessage}
              </p>
            )}
            <div className="d-flex justify-content-center mt-4">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || !!error || !collegecoursename}
              >
                {loading ? "Adding..." : "Add Course"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCourse;
