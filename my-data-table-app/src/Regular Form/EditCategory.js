import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
const EditCategory = () => {
  const { id } = useParams(); // Extract the category ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    categoryname: "",
  });
  const [originalCategoryName, setOriginalCategoryName] = useState(""); // State to store original category name
  const [categoryNameSuggestions, setCategoryNameSuggestions] = useState([]); // State for category name suggestions
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false); // To handle loading state during fetch
  useEffect(() => {
    fetchCategoryDetails();
    fetchCategoryList(); // Fetch the category list for suggestions
  }, []);
  // Fetch existing category details by ID
  const fetchCategoryDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/category/get/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch category details. Status: ${response.status}`);
      }
      const data = await response.json();
      setFormData({
        categoryname: data.categoryname,
      });
      setOriginalCategoryName(data.categoryname); // Store the original category name
    } catch (err) {
      setError(`An error occurred while fetching category details: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  // Fetch category list for suggestions
  const fetchCategoryList = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/category/get");
      if (!response.ok) {
        throw new Error(`Failed to fetch category list. Status: ${response.status}`);
      }
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      setError(`An error occurred while fetching categories for suggestions: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  // Fetch category name suggestions
  const fetchCategoryNameSuggestions = (value) => {
    if (value.trim() === "") {
      setCategoryNameSuggestions([]);
      return;
    }
    // Filter categories based on input
    const filteredSuggestions = categories.filter((category) =>
      category.categoryname.toLowerCase().includes(value.toLowerCase())
    );
    setCategoryNameSuggestions(filteredSuggestions);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "categoryname") {
      fetchCategoryNameSuggestions(value);
    }
  };
  // Handle suggestion click (for category name)
  const handleCategoryNameSuggestionClick = (categoryname) => {
    setFormData({ ...formData, categoryname });
    setCategoryNameSuggestions([]); // Clear suggestions
  };
  // Check if the category already exists
  const isCategoryExisting = (categoryname) => {
    return categories.some(
      (category) => category.categoryname.toLowerCase() === categoryname.toLowerCase()
    );
  };
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { categoryname } = formData;
    if (!categoryname) {
      setError("Category name is required.");
      return;
    }
    // Skip duplicate check if the category name hasn't changed
    if (formData.categoryname !== originalCategoryName) {
      if (isCategoryExisting(categoryname)) {
        setError("This category already exists.");
        return;
      }
    }
    try {
      const response = await fetch(`/api/category/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccessMessage("Category updated successfully!");
        setTimeout(() => navigate("/CategoryTable"), 1500);
      } else {
        setError(data.message || "Failed to update category.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="col-12 col-md-6">
        <div className="card shadow-lg p-5 rounded-4" style={{ backgroundColor: "#F9F9F9" }}>
          <h2 className="text-center mb-4 font-weight-bold text-primary">Edit Category</h2>
          <form onSubmit={handleSubmit}>
            {/* Category Name Input */}
            <div className="mb-3 w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>
              <label
                htmlFor="categoryname"
                className="form-label font-weight-medium"
                style={{ fontSize: "14px", fontWeight: "600" }}
              >
                Category Name:
              </label>
              <input
                type="text"
                id="categoryname"
                name="categoryname"
                value={formData.categoryname}
                onChange={handleChange}
                className="form-control form-control-lg rounded-3 shadow-sm"
                placeholder="Enter category name"
                required
              />
              {categoryNameSuggestions.length > 0 && (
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
                  {categoryNameSuggestions.map((suggestion) => (
                    <li
                      key={suggestion.id}
                      onClick={() => handleCategoryNameSuggestionClick(suggestion.categoryname)}
                      className="p-2 cursor-pointer"
                    >
                      {suggestion.categoryname}
                    </li>
                  ))}
                </ul>
              )}
            </div>
             {/* Success and Error Messages (Moved to bottom) */}
          <div className="mt-4">
            {error && (
              <div
                className="alert alert-danger py-2 text-center font-weight-medium w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                {error}
              </div>
            )}
            {successMessage && (
              <div
                className="alert alert-success py-2 text-center font-weight-medium w-100"
                style={{ maxWidth: "400px", margin: "0 auto" }}
              >
                {successMessage}
              </div>
            )}
          </div>
            {/* Submit Button */}
            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm mt-4"
                style={{ maxWidth: "400px" }}
                type="submit"
                disabled={loading || !formData.categoryname  || error}

              >
                Update Category
              </button>
            </div>
          </form>
         
        </div>
      </div>
    </div>
  );
};
export default EditCategory;