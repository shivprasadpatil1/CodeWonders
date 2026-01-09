// // src/DataTable.js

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
import { fetchData } from "./services/api";
import axios from "axios";
const DataTable = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const columns = [
    "id",
    "firstname",
    "middlename",
    "lastname",
    "email",
    "gender",
    "dateofbirth",
    "address",
    "country",
    "state",
    "district",
    "taluka",
    "villagecity",
    "pincode",
    "mobileno",
    "alternatemobno",
    "collegename",
    "collegeaddress",
    "collegecountry",
    "collegestate",
    "collegedistrict",
    "collegetaluka",
    "collegevillagecity",
    "collegepincode",
    "coursename",
    "courselist",
    "timebatch",
    "reference",
  ];

  useEffect(() => {
    const getData = async () => {
      const token = sessionStorage.getItem('accessToken'); // Assuming you are storing the token in sessionStorage

      try {
        if (!token) {
          throw new Error("No token found"); // If no token is available, throw an error
        }
      const response = await axios.get('http://localhost:3000/interns/data',{
          headers: {
              Authorization: `Bearer ${token}`, // Add Bearer token in the header
            },
      });        
      
      setData(response.data);
        setFilteredData(response.data); // Set the fetched data to state
        // return response.data;
      } catch (error) {
        console.error("Error fetching data in DataTable:", error);
      }
    };
    getData();
  }, []);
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
      <h1 className="mb-4">Data Table</h1>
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
      <Table striped bordered hover>
        <thead>
          <tr>
            {columns.map((key) => (
              <th key={key}>{key.charAt(0).toUpperCase() + key.slice(1)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentRecords.map((item) => (
            <tr key={item.id}>
              {columns.map((col) => (
                <td key={col}>{item[col]}</td>
              ))}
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
export default DataTable;
