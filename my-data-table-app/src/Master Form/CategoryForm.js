import React, { useEffect, useState } from "react";
import { Button, Form, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const CategoryForm = () => {
  const [categoryname, setCategoryName] = useState(""); // Keep it as a string
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [categories, setCategories] = useState([]);
    const [isFocused, setIsFocused] = useState(false); // Focus state to control suggestion visibility
  
  const [categoryNameSuggestions, setCategoryNameSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategoryList();
  }, []);

  const fetchCategoryList = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/category/get");
      if (!response.ok) {
        throw new Error(
          `Failed to fetch category list. Status: ${response.status}`
        );
      }
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      setErrorMessage(
        `An error occurred while fetching categories: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  //   const fetchCategoryNameSuggestions = (value) => {
  //     if (value.trim() === "") {
  //       setCategoryNameSuggestions([]);
  //       return;
  //     }
  //     const filteredSuggestions = categories.filter((category) =>
  //       category.categoryname.toLowerCase().includes(value.toLowerCase())
  //     );
  //     setCategoryNameSuggestions(filteredSuggestions);
  //     // Duplicate validation
  //     const categoryExist = categories.some(
  //         (category) =>
  //             category.categoryname.toLowerCase().trim() ===
  //         .toLowerCase().trim()
  //       );
  //       if (categoryExist) {
  //         setErrorMessage("This course is already added.");
  //       } else {
  //         setErrorMessage("");
  //       }
  //   };

  const handleChange = (e) => {
    const value = e.target.value;
    setCategoryName(value);

    const trimmedValue = value.trim();
    if (trimmedValue) {
      const filteredSuggestions = categories.filter((category) =>
        category.categoryname.toLowerCase().includes(trimmedValue.toLowerCase())
      );
      setCategoryNameSuggestions(filteredSuggestions);
    } else {
      setCategoryNameSuggestions([]);
    }

    // Duplicate validation
    const categoryExists = categories.some(
      (category) =>
        category.categoryname.toLowerCase().trim() ===
        trimmedValue.toLowerCase().trim()
    );
    if (categoryExists) {
      setErrorMessage("This course is already added.");
    } else {
      setErrorMessage("");
    }
  };
  
  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!categoryname.trim()) {
      setErrorMessage("Category name is required.");
      return;
    }
    try {
      const response = await fetch("/api/category/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ categoryname }),
      });
      if (response.ok) {
        setSuccessMessage("Category Added successfully!");
        setTimeout(() => navigate("/CategoryTable"), 1500);
        setCategoryName("");
        setCategories([...categories, { categoryname }]);
      } else {
        const errorData = await response.json();
        setErrorMessage(errorData.message || "Failed to add course.");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("Failed to connect to the server.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Container className="col-12 col-md-4">
        <div
          className="card shadow-lg p-5 rounded-4"
          style={{ backgroundColor: "#F9F9F9" }}
        >
          <h2 className="text-center mb-4 font-weight-bold text-primary">
            Add Category
          </h2>
          <Form onSubmit={handleSubmit}>
          <div className="mb-4 position-relative w-100" style={{ maxWidth: "400px", margin: "0 auto" }}>

            <Form.Group controlId="categoryname" className="mb-4">
              <Form.Label>Category Name:</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter category name"
                value={categoryname}
                onChange={handleChange}
                onFocus={handleFocus}   // Track focus
                  onBlur={handleBlur}     // Track blur (losing focus)
                // isInvalid={!!errorMessage}
                className={`form-control-lg ${
                  errorMessage ? "is-invalid" : ""
                } rounded-3 shadow-sm`}
              />
            </Form.Group>
            {isFocused && categoryNameSuggestions.length > 0 && (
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
                {categoryNameSuggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="p-2 cursor-pointer"
                    style={{
                      transition: "background-color 0.3s",
                    }}
                  >
                    {suggestion.categoryname}
                  </li>
                ))}
              </ul>
            )}
            </div>

            {/* <Form.Control.Feedback type="invalid">
              {errorMessage}
            </Form.Control.Feedback> */}
            <></>
            {errorMessage && <div className="text-danger mt-2 text-center">{errorMessage}</div>}

            {successMessage && (
              <div className="alert alert-success text-center d-flex justify-content-center ">
                {successMessage}
              </div>
            )}
            <div className="d-flex justify-content-center mt-4">
              <Button
                variant="primary"
                type="submit"
                className="w-50"
                disabled={errorMessage ? true : false || !categoryname}
              >
                Add Category Name
              </Button>
            </div>
          </Form>
        </div>
      </Container>
    </div>
  );
};

export default CategoryForm;
