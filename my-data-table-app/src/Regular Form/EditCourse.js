import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
const EditCourse = () => {
  const { id } = useParams(); // Extract the course ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    collegecoursename: "",
  });
  const [isFocused, setIsFocused] = useState(false); // Focus state to control suggestion visibility
  const [originalCourseName, setOriginalCourseName] = useState(""); // Store original course name
  const [courseNameSuggestions, setCourseNameSuggestions] = useState([]); // Suggestions for course names
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [courses, setCourses] = useState([]); // List of all courses
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchCourseDetails();
    fetchCourseList(); // Fetch the course list for suggestions
  }, []);
  // Fetch existing course details by ID
  const fetchCourseDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/courses/get/${id}`);
      if (!response.ok) {
        throw new Error(
          `Failed to fetch course details. Status: ${response.status}`
        );
      }
      const data = await response.json();
      setFormData({
        collegecoursename: data.collegecoursename,
      });
      setOriginalCourseName(data.collegecoursename); // Store the original course name
    } catch (err) {
      setError(
        `An error occurred while fetching course details: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  };
  // Fetch course list for suggestions
  const fetchCourseList = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/courses/get");
      if (!response.ok) {
        throw new Error(
          `Failed to fetch course list. Status: ${response.status}`
        );
      }
      const data = await response.json();
      setCourses(data);
    } catch (err) {
      setError(
        `An error occurred while fetching courses for suggestions: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  };
  const fetchCourseNameSuggestions = (value) => {
    if (value.trim() === "") {
      setCourseNameSuggestions([]);
      return;
    }
    const filteredSuggestions = courses.filter((course) =>
      course.collegecoursename.toLowerCase().includes(value.toLowerCase())
    );
    setCourseNameSuggestions(filteredSuggestions);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "collegecoursename") {
      setError("");
      if (isCourseExisting(value) && value !== originalCourseName) {
        setError("Course already exists");
      } else {
        setError("");
      }
      // filter Suggestions
      if (value) {
        const filteredSuggestions = courses.filter((course) =>
          course.collegecoursename.toLowerCase().includes(value.toLowerCase())
        );
        setCourseNameSuggestions(filteredSuggestions);
      } else {
        setCourseNameSuggestions([]);
      }
    }
  };
  const handleCourseNameSuggestionClick = (collegecoursename) => {
    setFormData({ ...formData, collegecoursename });
    setCourseNameSuggestions([]);
    setError("");
  };
  const isCourseExisting = (collegecoursename) => {
    return courses.some(
      (course) =>
        course.collegecoursename.toLowerCase().trim() ===
        collegecoursename.toLowerCase().trim()
    );
  };
  const handleFocus = () => {
    setIsFocused(true);
  };
  const handleBlur = () => {
    setIsFocused(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { collegecoursename } = formData;
    if (!collegecoursename) {
      setError("Course name is required.");
      return;
    }
    // Skip duplicate check if the course name hasn't changed
    if (formData.collegecoursename !== originalCourseName) {
      if (isCourseExisting(collegecoursename)) {
        setError("This course already exists.");
        return;
      }
    }
    try {
      const response = await fetch(`/api/courses/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccessMessage("Course updated successfully!");
        setTimeout(() => navigate("/CollegeCourseTable"), 1500);
      } else {
        setError(data.message || "Failed to update course.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-4">
        <div
          className="card shadow-lg p-5 rounded-4"
          style={{ backgroundColor: "#F9F9F9" }}
        >
          <h2 className="text-center mb-4 font-weight-bold text-primary">
            Edit Course
          </h2>
          <form onSubmit={handleSubmit}>
            <div
              className="mb-3 w-100"
              style={{ maxWidth: "400px", margin: "0 auto" }}
            >
              <label
                htmlFor="collegecoursename"
                cclassName="form-label "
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
                  id="collegecoursename"
                  name="collegecoursename"
                  value={formData.collegecoursename}
                  onChange={handleChange}
                  onFocus={handleFocus} // Track focus
                  onBlur={handleBlur}
                  className={`form-control ${
                    error ? "is-invalid" : ""
                  } form-control-lg rounded-3 shadow-sm`}
                  style={{ width: "75%", maxWidth: "400px" }} // Adjust width if needed
                  placeholder="Enter course name"
                  required
                />
              </div>
              {isFocused && courseNameSuggestions.length > 0 && (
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
                  {courseNameSuggestions.map((suggestion) => (
                    <li
                      key={suggestion.id}
                      onClick={() =>
                        handleCourseNameSuggestionClick(
                          suggestion.collegecoursename
                        )
                      }
                      className="p-2 cursor-pointer"
                      style={{
                        transition: "background-color 0.3s",
                      }}
                    >
                      {suggestion.collegecoursename}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {error && <p className="text-danger text-center mt-3">{error}</p>}
            {successMessage && (
              <p className="alert alert-success text-center mt-3">
                {successMessage}
              </p>
            )}
            <div className="d-flex justify-content-center mt-4">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || !formData.collegecoursename || error}
              >
                {loading ? "Updating..." : "Update Course"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default EditCourse;
