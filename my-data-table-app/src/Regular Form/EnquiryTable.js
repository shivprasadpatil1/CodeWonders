import React, { useState, useEffect } from "react";
import { Table, Form, Container, Row, Col, Button, Pagination } from "react-bootstrap";
import axios from "axios";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const EnquiryTable = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const navigate = useNavigate();
  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get("/api/interns/data");
        setData(response.data);
        setFilteredData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getData();
  }, []);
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
  const handleUpdate = (enquiryId) => {
    navigate(`/EditEnquiry/${enquiryId}`);
  };
  const handleDelete = (enquiryId) => {
    alert(`Delete Enquiry with ID: ${enquiryId}`);
  };
  // Pagination logic
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredData.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);
  return (
    <Container className="my-4">
      <Row className="mb-4">
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder="Search Enquiries..."
            value={search}
            onChange={handleSearch}
          />
        </Col>
      </Row>
      <div className="table-responsive">
        {/* Enquiry Data Table */}
        <Table striped bordered hover style={{ tableLayout: "auto" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>firstname</th>
              <th>middlename</th>
              <th>lastname</th>
              <th>email</th>
              <th>gender</th>
              <th>dob</th>
              <th>countryname</th>
              <th>statename</th>
              <th>districtname</th>
              <th>talukaname</th>
              <th>villagecityname</th>
              <th>pincode</th>
              <th>mobileno</th>
              <th>alternatemobileno</th>
              <th>qualification</th>
              <th>collegecoursename</th>
              <th>grade</th>
              <th>enddate</th>
              <th>collegecity</th>
              <th>collegename</th>
              <th>trainingcategories</th>
              <th>categoriesratings</th>
              <th>trainingbatch</th>
              <th>trainingreference</th>
              <th>Family Details</th>
              <th>Interns</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.map((enquiry) => {
              const familyRows = enquiry.familyDetails || [];
              const internRows = enquiry.interns || [];
              const categoriesRows = Object.entries(enquiry.categoriesratings) || [];
              const trainingCategories = enquiry.trainingcategories || [];
              const maxRows = Math.max(familyRows.length, internRows.length, categoriesRows.length, trainingCategories.length, 1);
              return (
                <React.Fragment key={enquiry.id}>
                  <tr>
                    <td>{enquiry.id}</td>
                    <td>{enquiry.firstname}</td>
                    <td>{enquiry.middlename}</td>
                    <td>{enquiry.lastname}</td>
                    <td>{enquiry.email}</td>
                    <td>{enquiry.gender}</td>
                    <td>{enquiry.dob}</td>
                    <td>{enquiry.countryname}</td>
                    <td>{enquiry.statename}</td>
                    <td>{enquiry.districtname}</td>
                    <td>{enquiry.talukaname}</td>
                    <td>{enquiry.villagecityname}</td>
                    <td>{enquiry.pincode}</td>
                    <td>{enquiry.mobileno}</td>
                    <td>{enquiry.alternatemobileno}</td>
                    <td>{enquiry.qualification}</td>
                    <td>{enquiry.collegecoursename}</td>
                    <td>{enquiry.grade}</td>
                    <td>{enquiry.enddate}</td>
                    <td>{enquiry.collegecity}</td>
                    <td>{enquiry.collegename}</td>
                    <td>
                      {trainingCategories.length > 0 ? (
                        <ul>
                          {trainingCategories.map((category, index) => (
                            <li key={index}>{category}</li>
                          ))}
                        </ul>
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td>
                      {categoriesRows.map(([category, rating]) => (
                        <div key={category}>{category}: {rating}</div>
                      ))}
                    </td>
                    <td>{enquiry.trainingbatch}</td>
                    <td>{enquiry.trainingreference.join(", ")}</td>
                    <td>
                      {familyRows.length > 0 && (
                        <>
                          <strong>Family Member 1</strong>
                          <ul>
                            <li>familyfirstname: {familyRows[0].familyfirstname}</li>
                            <li>familymiddlename: {familyRows[0].familymiddlename}</li>
                            <li>familylastname: {familyRows[0].familylastname}</li>
                            <li>relation: {familyRows[0].relation}</li>
                            <li>occupation: {familyRows[0].occupation}</li>
                            <li>familymobileno: {familyRows[0].familymobileno}</li>
                            <li>familyalternatemobileno: {familyRows[0].familyalternatemobileno}</li>
                          </ul>
                        </>
                      )}
                      {familyRows.length > 1 && (
                        <>
                          <strong>Family Member 2</strong>
                          <ul>
                            <li>familyfirstname: {familyRows[1].familyfirstname}</li>
                            <li>familymiddlename: {familyRows[1].familymiddlename}</li>
                            <li>familylastname: {familyRows[1].familylastname}</li>
                            <li>relation: {familyRows[1].relation}</li>
                            <li>occupation: {familyRows[1].occupation}</li>
                            <li>familymobileno: {familyRows[1].familymobileno}</li>
                            <li>familyalternatemobileno: {familyRows[1].familyalternatemobileno}</li>
                          </ul>
                        </>
                      )}
                      {familyRows.length === 0 && "N/A"}
                    </td>
                    <td>
                      {internRows.length > 0 && (
                        <>
                          <strong>Intern 1</strong>
                          <ul>
                            <li>companyname: {internRows[0].companyname}</li>
                            <li>internshipduration: {internRows[0].internshipduration}</li>
                            <li>technology: {internRows[0].technology}</li>
                            <li>otherdetails: {internRows[0].otherdetails}</li>
                          </ul>
                        </>
                      )}
                      {internRows.length > 1 && (
                        <>
                          <strong>Intern 2</strong>
                          <ul>
                            <li>companyname: {internRows[1].companyname}</li>
                            <li>internshipduration: {internRows[1].internshipduration}</li>
                            <li>technology: {internRows[1].technology}</li>
                            <li>otherdetails: {internRows[1].otherdetails}</li>
                          </ul>
                        </>
                      )}
                      {internRows.length === 0 && "N/A"}
                    </td>
                    <td>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleUpdate(enquiry.id)}
                        className="mr-2"
                      >
                        <FaEdit /> Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(enquiry.id)}
                      >
                        <FaTrashAlt /> Delete
                      </Button>
                    </td>
                  </tr>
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
          <Pagination.Item disabled>{`Page ${currentPage} of ${totalPages}`}</Pagination.Item>
          <Pagination.Next
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      </div>
    </Container>
  );
};
export default EnquiryTable;






