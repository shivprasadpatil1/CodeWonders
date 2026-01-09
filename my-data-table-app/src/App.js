import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar"; // Assuming this is your navigation component
import AdminLoggedIn from "./AdminLoggedIn";
import AddState from "./Master Form/AddState";
import AddDistrict from "./Master Form/AddDistrict";
import CollegeInformation from "./Master Form/CollegeInformation";
import AddCountry from "./Master Form/AddCountry";
import AddMenu from "./AddMenu";
import CountryTable from "./Regular Form/CountryTable";
import 'bootstrap/dist/css/bootstrap.min.css';
import EditCountry from "./Regular Form/EditCountry";
import AddTaluka from "./Master Form/AddTaluka";
import StateTable from "./Regular Form/StateTable";
import DistrictTable from "./Regular Form/DistrictTable";
import EditDistrict from "./Regular Form/EditDistrict";
import TalukaTable from "./Regular Form/TalukaTable";
import EditTaluka from "./Regular Form/EditTaluka";
import AddVillagecity from "./Master Form/AddVillagecity";
import VillageCityTable from "./Regular Form/VillageCityTable";
import EditVillageCity from "./Regular Form/EditVillageCity";
import AddDesignation from "./Master Form/AddDesignation";
import DesignationTable from "./Regular Form/DesignationTable";
import EditDesignation from "./Regular Form/EditDesignation";
import EditState from "./Regular Form/EditState";
import AddUniversity from "./Master Form/AddUniversity";
import AddCourse from "./Master Form/AddCourse";
import CollegeTable from "./Regular Form/CollegeTable";
import CollegeReferralForm from "./Master Form/CollegeReferralForm";
import CollegeReferralTable from "./Regular Form/CollegeReferralTable";
import EditCollegeReferral from "./Regular Form/EditCollegeReferral";
import TrainingPathForm from "./Master Form/TrainingPathForm";
import TrainingPathTable from "./Regular Form/TrainingPathTable";
import EditTrainingPath from "./Regular Form/EditTrainingPath";
import CategoryForm from "./Master Form/CategoryForm";
import CategoryTable from "./Regular Form/CategoryTable";
import EditCategory from "./Regular Form/EditCategory";
import EnquiryForm from "./Regular Form/EnquiryForm";
import CollegeCourseTable from "./Regular Form/CollegeCourseTable";
import UniversityTable from "./Regular Form/UniversityTable";
import EnquiryTable from "./Regular Form/EnquiryTable";
import HomePage from "./Regular Form/HomePage";
import EditCourse from "./Regular Form/EditCourse";

const App = () => {
  return (
    <BrowserRouter>  {/* Make sure this is wrapping the entire app */}
      {/* <Navbar /> */}
      <div className="App">
        <Routes>

          
          <Route path="/" element={<HomePage />} />
          <Route path="/Admin" element={<AdminLoggedIn />} />
          {/* <Route path="/Datatable" element={<DataTable />} /> */}
          <Route path="/AddCountry" element={<AddCountry />} />
          <Route path="/EnquiryForm" element={<EnquiryForm />} />
          <Route path="/AddState" element={<AddState />} />
          <Route path="/AddDistrict" element={<AddDistrict />} />
          <Route path="/AddTaluka" element={<AddTaluka />} />
          <Route path="/AddMenu" element={<AddMenu />} />
          <Route path="/CollegeInformation" element={<CollegeInformation />} />
          <Route path="/country-table" element={<CountryTable />} />
          <Route path="/edit-country/:id" element={<EditCountry />} />
          <Route path="/StateTable" element={<StateTable />} />
          <Route path="/DistrictTable" element={<DistrictTable />} />
          <Route path="/edit-district/:id" element={<EditDistrict />} />
          <Route path="/TalukaTable" element={<TalukaTable />} />
          <Route path="/EditTaluka/:id" element={<EditTaluka />} />
          <Route path="/AddVillagecity" element={<AddVillagecity />} />
          <Route path="/VillageCityTable" element={<VillageCityTable />} />
          <Route path="/EditVillageCity/:id" element={<EditVillageCity />} />
          <Route path="/DesignationTable" element={<DesignationTable />} />
          <Route path="/AddDesignation" element={<AddDesignation />} />
          <Route path="/EditDesignation/:id" element={<EditDesignation />} />
          <Route path="/EditState/:id" element={<EditState />} />
          <Route path="/AddUniversity" element={<AddUniversity />} />
          <Route path="/AddCourse" element={<AddCourse />} />
          <Route path="/CollegeTable" element={<CollegeTable />} />
          <Route path="/CollegeReferralForm" element={<CollegeReferralForm />} />
          <Route path="/CollegeReferralTable" element={<CollegeReferralTable />} />
          <Route path="/EditCollegeReferral/:id" element={<EditCollegeReferral />} />
          <Route path="/TrainingPathForm" element={<TrainingPathForm />} />
          <Route path="/TrainingPathTable" element={<TrainingPathTable />} />
          <Route path="/EditTrainingPath/:id" element={<EditTrainingPath />} />
          <Route path="/CategoryForm" element={< CategoryForm/>} />
          <Route path="/CategoryTable" element={< CategoryTable/>} />
          <Route path="/EditCategory/:id" element={< EditCategory/>} />
          <Route path="/CollegeCourseTable" element={< CollegeCourseTable/>} />
          <Route path="/UniversityTable" element={< UniversityTable/>} />

          <Route path="/EditCourse/:id" element={< EditCourse/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
