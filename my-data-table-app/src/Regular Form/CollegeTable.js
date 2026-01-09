import React, { useState, useEffect } from "react";
import {
  Table,
  Form,
  Container,
  Row,
  Col,
  Button,
  Pagination,
  DropdownButton,
  Dropdown,
} from "react-bootstrap";
import axios from "axios";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const CollegeTable = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get("/api/college/all");
        setData(response.data);
        setFilteredData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getData();
  }, []);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleSearch = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearch(searchValue);
    setFilteredData(
      data.filter((item) =>
        Object.values(item).some((val) =>
          String(val).toLowerCase().includes(searchValue)
        )
      )
    );
    setCurrentPage(1);
  };

  const handleUpdate = (collegeId) => {
    navigate(`/edit-college/${collegeId}`);
  };

  const handleDelete = (collegeId) => {
    alert(`Delete College with ID: ${collegeId}`);
  };

  const handleRecordsPerPageChange = (count) => {
    setRecordsPerPage(count);
    setCurrentPage(1);
  };
  // Pagination logic
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredData.slice(
    indexOfFirstRecord,
    indexOfLastRecord
  );
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Country Data Table</h1>

      <Container className="my-4">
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

        <div className="table-responsive">
          {/* College Data Table */}
          <Table striped bordered hover style={{ tableLayout: "auto" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>College Name</th>
                <th>University</th>
                <th>Campus</th>
                <th>Address</th>
                <th>Country</th>
                <th>State</th>
                <th>District</th>
                <th>Taluka</th>
                <th>City</th>
                <th>Phone Number</th>
                <th>Email</th>
                <th>Pincode</th>
                <th>Status</th>
                <th>Persons</th>
                <th>Courses</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentRecords.map((college) => {
                const personRows = college.collegePersons || [];
                const courseRows = college.collegeCourses || [];
                const maxRows = Math.max(
                  personRows.length,
                  courseRows.length,
                  1
                );

                return (
                  <React.Fragment key={college.id}>
                    {Array.from({ length: maxRows }).map((_, rowIndex) => (
                      <tr key={`${college.id}-${rowIndex}`}>
                        {rowIndex === 0 && (
                          <>
                            <td rowSpan={maxRows}>{college.id}</td>
                            <td rowSpan={maxRows}>{college.collegename}</td>
                            <td rowSpan={maxRows}>{college.university}</td>
                            <td rowSpan={maxRows}>{college.collegecampus}</td>
                            <td rowSpan={maxRows}>{college.collegeaddress}</td>
                            <td rowSpan={maxRows}>{college.collegecountry}</td>
                            <td rowSpan={maxRows}>{college.collegestate}</td>
                            <td rowSpan={maxRows}>{college.collegedistrict}</td>
                            <td rowSpan={maxRows}>{college.collegetaluka}</td>
                            <td rowSpan={maxRows}>{college.collegecity}</td>
                            <td rowSpan={maxRows}>{college.collegephoneno}</td>
                            <td rowSpan={maxRows}>{college.collegeemail}</td>
                            <td rowSpan={maxRows}>{college.collegepincode}</td>
                            <td rowSpan={maxRows}>{college.collegestatus}</td>
                          </>
                        )}

                        <td>
                          {personRows[rowIndex] ? (
                            <ul>
                              <strong>Person {rowIndex + 1}</strong>
                              <li>
                                Name: {personRows[rowIndex].collegepersonname}
                              </li>
                              <li>
                                Designation:{" "}
                                {personRows[rowIndex].collegepersondesignation}
                              </li>
                              <li>
                                Mobile:{" "}
                                {personRows[rowIndex].collegepersonmobileno}
                              </li>
                              <li>
                                Email: {personRows[rowIndex].collegepersonemail}
                              </li>
                            </ul>
                          ) : rowIndex === 0 ? (
                            "N/A"
                          ) : null}
                        </td>

                        <td>
                          {courseRows[rowIndex] ? (
                            <ul>
                              <strong>Course {rowIndex + 1}</strong>
                              <li>
                                Name: {courseRows[rowIndex].collegecoursename}
                              </li>
                              <li>
                                Duration:{" "}
                                {courseRows[rowIndex].collegecourseduration}
                              </li>
                              <li>
                                Internship:{" "}
                                {courseRows[rowIndex].internshipapplicability
                                  ? "Yes"
                                  : "No"}
                              </li>
                              <li>
                                Internship Duration:{" "}
                                {courseRows[rowIndex].internshipduration}
                              </li>
                              <li>
                                Student Intake:{" "}
                                {courseRows[rowIndex].studentintake}
                              </li>
                              <li>
                                HOD: {courseRows[rowIndex].collegecoursehodname}
                              </li>
                              <li>
                                Phone: {courseRows[rowIndex].collegecoursehodno}
                              </li>
                              <li>
                                Email:{" "}
                                {courseRows[rowIndex].collegecoursehodemail}
                              </li>
                            </ul>
                          ) : rowIndex === 0 ? (
                            "N/A"
                          ) : null}
                        </td>

                        {rowIndex === 0 && (
                          <td rowSpan={maxRows}>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleUpdate(college.id)}
                              className="mr-2"
                            >
                              <FaEdit /> Edit
                            </Button>
                            {/* <Button
                              variant="danger"
                              size="sm"
                              onClick={() => handleDelete(college.id)}
                            >
                              <FaTrashAlt /> Delete
                            </Button> */}
                          </td>
                        )}
                      </tr>
                    ))}
                  </React.Fragment>
                );
              })}
            </tbody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <Pagination>
            <Pagination.Prev
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            />
            <Pagination.Item
              disabled
            >{`Page ${currentPage} of ${totalPages}`}</Pagination.Item>
            <Pagination.Next
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            />
          </Pagination>
        </div>
      </Container>
    </div>
  );
};

export default CollegeTable;
