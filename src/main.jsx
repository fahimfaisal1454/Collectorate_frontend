import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Root from "./components/Root";
import Home from "./pages/Home/Home";
import TeachersAndStaff from "./pages/Faculty/Faculty";
import Admission from "./pages/Admission/Admission";
import Gallery from "./pages/Gallery/Gallery";
import Notices from "./pages/Notice/Notices";
import Contact from "./pages/Contact/Contact";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import Dashboard from "./Layout/Dashboard";
import AddNotice from "./pages/DashboardPages/Notice/AddNotice";
import CollegeInfo from "../src/pages/DashboardPages/Master/CollegeInfo";
import GalleryUpload from "../src/pages/DashboardPages/Master/GalleryUpload";
import AddClass from "../src/pages/DashboardPages/Master/AddClass";
import PrincipalForms from "../src/pages/DashboardPages/Master/PrincipalForms";
import AddSubject from "../src/pages/DashboardPages/Master/AddSubject";
import StaffInfo from "../src/pages/DashboardPages/Default/StaffInfo";
import TeacherInfo from "../src/pages/DashboardPages/Default/TeacherInfo";
import StudentInfo from "../src/pages/DashboardPages/Default/StudentInfo";
import ClassRoutine from "../src/pages/DashboardPages/academics/ClassRoutine";
import CommitteeMembers from "./pages/DashboardPages/Master/CommitteeMembers";
import ContactList from "../src/pages/DashboardPages/Master/ContactList"

import "./index.css";
import Login from "./pages/Authentication/Login";
import Register from "./pages/Authentication/Register";
import { UserProvider } from "./Provider/UseProvider";
import ProtectedRoute from "./Provider/ProtectedRoute";
import GalleryList from "./pages/DashboardPages/Master/GalleryList";
import Routine from "./pages/Academic/Routine";
import Results from "./pages/Academic/Result";
import ResultManager from "./pages/DashboardPages/academics/ResultManager";



const router = createBrowserRouter([
  {
    path: "/",
    children: [
   
      { path: "login", element: <Login/> },
      { path: "register", element: <Register/>},
    ],
  },
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "teachers-and-staff", element: <TeachersAndStaff /> },
      { path: "admission", element: <Admission /> },
      { path: "gallery", element: <Gallery /> },
      { path: "notices", element: <Notices /> },
      { path: "contact", element: <Contact /> },
        { path: "routine", element: <Routine></Routine> },
          { path: "result", element: <Results></Results> },
      { path: "*", element: <ErrorPage /> }, // fallback route
    ],
  },
  {
    path: "/dashboard",
    element:<ProtectedRoute><Dashboard></Dashboard></ProtectedRoute>,
    children: [
      {
        path: "college-info",
        element: <CollegeInfo></CollegeInfo>,
      },
      
      {
        path: "gallery-upload",
        element: <GalleryUpload></GalleryUpload>,
      },
      {
        path: "gallery-list",
        element: <GalleryList></GalleryList>,
      },
      {
        path: "principal-info",
        element: <PrincipalForms></PrincipalForms>,
      },
      {
        path: "student-info-form",
        element: <StudentInfo></StudentInfo>,
      },
      {
        path: "teacher-info-form",
        element: <TeacherInfo></TeacherInfo>,
      },
      {
        path: "staff-info-form",
        element: <StaffInfo></StaffInfo>,
      },

      {
        path: "contact-list",
        element: <ContactList></ContactList>,
      },

      {
        path: "add-class",
        element: <AddClass></AddClass>,
      },

      {
        path: "add-subject",
        element: <AddSubject></AddSubject>,
      },

      {
        path: "class-routine",
        element: <ClassRoutine></ClassRoutine>,
      },

       {
        path: "result-manager",
        element: <ResultManager></ResultManager>,
      },


      {
        path: "add-committee",
        element: <CommitteeMembers></CommitteeMembers>,
      },

      {
        path: "add-notices",
        element: <AddNotice></AddNotice>,
      },
      
    ],
  },
]);


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  </React.StrictMode>
);