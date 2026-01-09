//  src/Regular Form/TrainingPathTable.js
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
import { FaEdit, FaTrashAlt } from "react-icons/fa"; // Adjust imports if needed
import { useNavigate } from "react-router-dom";
const TrainingPathTable = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const navigate = useNavigate();
  const columns = [
    "id",
    "trainingpathtitle",
    "trainingpathid",
    "trainingpathduration",
    "trainingpathschedule",
    "trainingpathfees",
    "trainingpathrevisionid",
    "trainingpathrevisiondate",
    "action",
  ];
  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get("/api/training-path/get"); // Adjust the API endpoint if needed
        setData(response.data);
        setFilteredData(response.data);
      } catch (error) {
        console.error("Error fetching training path data:", error);
      }
    };
    getData();
  }, []);
  // Handle Update: Navigate to the edit form with prefilled data
  const handleUpdate = (trainingPathId) => {
    navigate(`/EditTrainingPath/${trainingPathId}`); // Navigate to the edit page with the training path's ID
  };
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
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredData.slice(
    indexOfFirstRecord,
    indexOfLastRecord
  );
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  const handleRecordsPerPageChange = (count) => {
    setRecordsPerPage(count);
    setCurrentPage(1);
  };
  return (
    <div className="container mt-5">
      <h1 className="mb-4">Training Path Data Table</h1>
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
                {key === "trainingpathtitle"
                  ? "Training Path Title"
                  : key === "trainingpathid"
                  ? "Training Path ID"
                  : key === "trainingpathduration"
                  ? "Duration"
                  : key === "trainingpathschedule"
                  ? "Schedule"
                  : key === "trainingpathfees"
                  ? "Fees"
                  : key === "trainingpathrevisionid"
                  ? "Revision ID"
                  : key === "trainingpathrevisiondate"
                  ? "Revision Date"
                  : key.charAt(0).toUpperCase() + key.slice(1)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentRecords.map((trainingPath) => (
            <tr key={trainingPath.id}>
              <td>{trainingPath.id}</td>
              <td>{trainingPath.trainingpathtitle}</td>
              <td>{trainingPath.trainingpathid}</td>
              <td>{trainingPath.trainingpathduration}</td>
              <td>{trainingPath.trainingpathschedule}</td>
              <td>{trainingPath.trainingpathfees}</td>
              <td>{trainingPath.trainingpathrevisionid}</td>
              <td>{trainingPath.trainingpathrevisiondate}</td>
              <td style={{ display: "flex", justifyContent: "center" }}>
                <button className="btn btn-primary mr-2 mx-5" onClick={() => handleUpdate(trainingPath.id)}>
                  <FaEdit /> Edit
                </button>
              </td>
            </tr>
          ))}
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
                className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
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
              className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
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
export default TrainingPathTable;