import React, { useState, useEffect } from "react";
import {
  Table,
  Form,
  Dropdown,
  DropdownButton,
  Container,
  Row,
  Col,
  Button,
} from "react-bootstrap";
import axios from "axios";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const DistrictTable = () => {
  const [district, setDistrict] = useState([]); // States Data
  const [states, setStates] = useState([]); // states Data
  const [filteredData, setFilteredData] = useState([]); // Filtered States
  const [search, setSearch] = useState(""); // Search Query
  const [currentPage, setCurrentPage] = useState(1); // Current Page
  const [recordsPerPage, setRecordsPerPage] = useState(10); // Records per Page
  const navigate = useNavigate();
  const columns = ["id", "stateid", "state", "districtname", "action"]; // Table Headers
  // Fetch Countries and States Data
  useEffect(() => {
    const getStates = async () => {
      try {
        const response = await axios.get(
          "/api/state/allStates"
        );
        console.log("States:", response.data); // Log the country data
        setStates(response.data);
      } catch (error) {
        console.error("Error fetching state data:", error);
      }
    };
    const getDistricts = async () => {
      try {
        const response = await axios.get(
          "/api/district/allDistricts"
        );
        console.log("Districts:", response.data); // Log the state data
        setDistrict(response.data);
        setFilteredData(response.data);
      } catch (error) {
        console.error("Error fetching district data:", error);
      }
    };
    getStates();
    getDistricts();
  }, []);
  // Navigate to Edit Page
  const handleUpdate = (districtId) => {
    navigate(`/edit-district/${districtId}`);
  };
  // Search States
  const handleSearch = (event) => {
    const searchValue = event.target.value;
    setSearch(searchValue);
    const filtered = district.filter((item) =>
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
      <h1 className="mb-4">District Data Table</h1>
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
                {key === "state"
                  ? "State"
                  : key.charAt(0).toUpperCase() + key.slice(1)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentRecords.map((district) => {
            const state = district.state; // Access the 'country' object directly
            console.log("District:", district); // Log state data
            console.log("Country found:", state); // Log country data
            return (
              <tr key={district.id}>
                <td>{district.id}</td>
                <td>{state ? state.id : "N/A"}</td>
                {/* Access country.id */}
                <td>{state ? state.statename : "N/A"}</td>
                <td>{district.districtname}</td>
                <td>
                  <Button
                    variant="primary"
                    className="mr-2"
                    onClick={() => handleUpdate(district.id)}
                  >
                    <FaEdit /> Edit
                  </Button>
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
export default DistrictTable;
