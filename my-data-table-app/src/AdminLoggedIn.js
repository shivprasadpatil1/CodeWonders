import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLoggedIn = () => {
  const [values, setValues] = useState({
    username: "",
    password: "", // Initialize password field
  });
  // const [uploadStatus, setUploadStatus] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevents the default form submission behavior
    console.log("Form Submitted: ", values);


    try {
      const response = await fetch("http://localhost:3000/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values), // Sending `values` as the request payload
      });

      if (response.ok) {
        const data = await response.json();
        const { accessToken  } = data; // Assuming the server returns access_token

        console.log("Login successful:", data);
        alert("Login successfully: ");
        sessionStorage.setItem('accessToken', accessToken );
        console.log('Stored token:', sessionStorage.getItem('accessToken')); // Debugging


        navigate('/EnquiryTable')
        setTimeout(() => {
          // Redirect to reset password page with username as a query parameter
          // router.push(`/login`);
        }, 1000);
        setErrors({});
      } else {
        const error = await response.json();
        console.error("Login failed:", error);
        alert(`Login failed: ${error.message || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("There was an error processing your request.");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center text-white">
      {/* <div>
        {uploadStatus && (
          <div
            className={`alert ${
              uploadStatus.includes("failed") ? "alert-danger" : "alert-success"
            } alert-dismissible fade show`}
            role="alert"
          ></div>
        )}
      </div> */}
      <div className="col-md-6 col-sm-6 p-5 bg-white text-dark rounded shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="text-center mb-4">
            <h1 className="h3 mb-3 font-weight-normal">
              <b>Admin Login</b>
            </h1>
          </div>

          <div className="form-group mb-3">
            <label htmlFor="username">
              <b>Username</b>
            </label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter Your Username"
              className="form-control mt-1"
              value={values.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label htmlFor="password">
              <b>Password:</b>
            </label>
            <input
              type="password" // Corrected to password type for security
              name="password"
              id="password"
              placeholder="Enter Your Password"
              className="form-control mt-1 mb-3"
              value={values.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="text-center mt-6">
            <button type="submit" className="btn btn-primary">
              Login
            </button>{" "}
            {/* Corrected to submit */}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLoggedIn;
