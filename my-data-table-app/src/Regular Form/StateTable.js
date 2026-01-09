  import React, { useState, useEffect } from "react";
  import {
    Table,
    Form,
    Dropdown,
    DropdownButton,
    Container,
    Row,
    Col,
  } from "react-bootstrap";
  import axios from "axios";
  import { FaEdit, FaTrashAlt } from "react-icons/fa";
  import { useNavigate } from "react-router-dom";
  const StateTable = () => {
    const [data, setData] = useState([]); // States Data
    const [countries, setCountries] = useState([]); // Countries Data
    const [filteredData, setFilteredData] = useState([]); // Filtered States
    const [search, setSearch] = useState(""); // Search Query
    const [currentPage, setCurrentPage] = useState(1); // Current Page
    const [recordsPerPage, setRecordsPerPage] = useState(10); // Records per Page
    const navigate = useNavigate();
    const columns = ["id", "countryid", "country", "statename", "action"]; // Table Headers
    // Fetch Countries and States Data
    useEffect(() => {
      const getCountries = async () => {
        try {
          const response = await axios.get("/api/country/get");
          console.log("Countries:", response.data); // Log the country data
          setCountries(response.data);
        } catch (error) {
          console.error("Error fetching country data:", error);
        }
      };
      const getStates = async () => {
        try {
          const response = await axios.get("/api/state/allStates");
          console.log("States:", response.data); // Log the state data
          setData(response.data);
          setFilteredData(response.data);
        } catch (error) {
          console.error("Error fetching state data:", error);
        }
      };
      getCountries();
      getStates();
    }, []);
    // Navigate to Edit Page
    const handleUpdate = (stateId) => {
      navigate(`/EditState/${stateId}`);
    };
    // Search States
    const handleSearch = (event) => {
      const searchValue = event.target.value;
      setSearch(searchValue);
      const filtered = data.filter((item) =>
        Object.values(item).some((val) =>
          String(val).toLowerCase().includes(searchValue.toLowerCase())
        )
      );
      setFilteredData(filtered);
      setCurrentPage(1);
    };
    // Pagination Variables
    const indexOfLastRecord = currentPage * recordsPerPage;
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
    const currentRecords = filteredData.slice(
      indexOfFirstRecord,
      indexOfLastRecord
    );
    const totalPages = Math.ceil(filteredData.length / recordsPerPage);
    // Pagination Functions
    const handlePageChange = (pageNumber) => {
      setCurrentPage(pageNumber);
    };
    const handleRecordsPerPageChange = (count) => {
      setRecordsPerPage(count);
      setCurrentPage(1);
    };
    return (
      <div className="container mt-5">
        <h1 className="mb-4">State Data Table</h1>
        <Container>
          <Row className="mb-3">
            <Col className="d-flex justify-content-start">
              <DropdownButton
                id="dropdown-basic-button"
                title={`Show ${recordsPerPage} entries`}
                onSelect={(e) => handleRecordsPerPageChange(Number(e))}
                variant="light"
                className="border-0"
              >
                <Dropdown.Item eventKey="10">10</Dropdown.Item>
                <Dropdown.Item eventKey="20">20</Dropdown.Item>
                <Dropdown.Item eventKey="50">50</Dropdown.Item>
                <Dropdown.Item eventKey="100">100</Dropdown.Item>
              </DropdownButton>
            </Col>
            <Col xs="auto" className="d-flex justify-content-end">
              <Form.Control
                type="text"
                placeholder="Search Here"
                value={search}
                onChange={handleSearch}
                style={{ maxWidth: "300px" }}
              />
            </Col>
          </Row>
        </Container>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              {columns.map((key) => (
                <th key={key}>
                  {key === "country"
                    ? "Country"
                    : key.charAt(0).toUpperCase() + key.slice(1)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentRecords.map((state) => {
              const country = state.country; // Access the 'country' object directly
              console.log("State:", state); // Log state data
              console.log("Country found:", country); // Log country data
              return (
                <tr key={state.id}>
                  <td>{state.id}</td>
                  <td>{country ? country.id : "N/A"}</td>
                  {/* Access country.id */}
                  <td>{country ? country.countryname : "N/A"}</td>
                  <td>{state.statename}</td>
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleUpdate(state.id)}
                    >
                      <FaEdit /> Edit
                    </button>
                    <button className="btn btn-danger">
                      <FaTrashAlt /> Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            Showing {indexOfFirstRecord + 1} to{" "}
            {Math.min(indexOfLastRecord, filteredData.length)} of{" "}
            {filteredData.length} entries
          </div>
          <nav>
            <ul className="pagination">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
              </li>
              {[...Array(totalPages)].map((_, index) => (
                <li
                  key={index}
                  className={`page-item ${
                    currentPage === index + 1 ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    );
  };
  export default StateTable;