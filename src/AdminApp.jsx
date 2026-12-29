import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./index.css";
import CreateAdmin from "./scripts/CreateAdmin";
import DashContainer from "./dashboard/DashContainer";
import Dashboard from "./dashboard/dashboardRoutes/Dashboard";
import RegistrationsManagement from "./dashboard/dashboardRoutes/RegistrationsManagement";
import CoursesManagement from "./dashboard/dashboardRoutes/CoursesManagement";
import EventAttendees from "./dashboard/dashboardRoutes/EventAttendees";
import CreateBlog from "./dashboard/dashboardRoutes/CreateBlog";
import ViewBlogs from "./dashboard/dashboardRoutes/ViewBlogs";
import Users from "./dashboard/dashboardRoutes/Users";
import Signin from "./dashboard/dashboardRoutes/Signin";
import Signup from "./dashboard/dashboardRoutes/SignUp";
import CreateWebinar from "./dashboard/dashboardRoutes/CreateWebinar";
import CourseRegistrants from "./dashboard/dashboardRoutes/CourseRegistrants";
import Partners from "./dashboard/dashboardRoutes/Partners";
import Certificates from "./dashboard/dashboardRoutes/Certificates";

export default function AdminApp() {
  useEffect(() => { document.title = "Staff | Zion Tech Hub"; }, []);
  return (
    <div className="overflow-hidden">
      <Toaster position="top-right" />
      <Routes>
        <Route path="/create-admin" element={<CreateAdmin />} />
        <Route path="/dashboard" element={<DashContainer />}>
          <Route path="home" element={<Dashboard />} />
          <Route path="viewblogs" element={<ViewBlogs />} />
          <Route path="create-blog" element={<CreateBlog />} />
          <Route path="partnership-program" element={<Partners />} />
          <Route path="course-registrants" element={<CourseRegistrants />} />
          <Route path="event-attendees" element={<EventAttendees />} />
          <Route path="create-webinar" element={<CreateWebinar />} />
          <Route path="users" element={<Users />} />
          <Route path="registrations" element={<RegistrationsManagement />} />
          <Route path="courses" element={<CoursesManagement />} />
          <Route path="certificate" element={<Certificates />} />
        </Route>
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
}
