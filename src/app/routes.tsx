import { createBrowserRouter } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import LandingPage from "./components/landing/LandingPage";
import LoginPage from "./components/auth/LoginPage";
import RegisterPage from "./components/auth/RegisterPage";
import VerifyEmailPage from "./components/auth/VerifyEmailPage";
import ForgotPasswordPage from "./components/auth/ForgotPasswordPage";

// Admin
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminUsers from "./components/admin/AdminUsers";
import AdminTeacherApproval from "./components/admin/AdminTeacherApproval";
import AdminClasses from "./components/admin/AdminClasses";
import AdminSettings from "./components/admin/AdminSettings";

// Teacher
import TeacherDashboard from "./components/teacher/TeacherDashboard";
import TeacherCourses from "./components/teacher/TeacherCourses";
import TeacherCourseDetail from "./components/teacher/TeacherCourseDetail";
import TeacherAssignments from "./components/teacher/TeacherAssignments";
import TeacherSubmissions from "./components/teacher/TeacherSubmissions";
import TeacherAIAnalytics from "./components/teacher/TeacherAIAnalytics";

// Student
import StudentDashboard from "./components/student/StudentDashboard";
import StudentCatalog from "./components/student/StudentCatalog";
import StudentCourseDetail from "./components/student/StudentCourseDetail";
import StudentAssignments from "./components/student/StudentAssignments";
import StudentGrades from "./components/student/StudentGrades";
import StudentProfile from "./components/student/StudentProfile";

export const router = createBrowserRouter([
  // Public Routes
  { path: "/", element: <LandingPage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/verify-email", element: <VerifyEmailPage /> },
  { path: "/forgot-password", element: <ForgotPasswordPage /> },

  // App Routes (with Sidebar + Topbar)
  {
    element: <AppLayout />,
    children: [
      // Admin
      { path: "/admin/dashboard", element: <AdminDashboard /> },
      { path: "/admin/users", element: <AdminUsers /> },
      { path: "/admin/teacher-approval", element: <AdminTeacherApproval /> },
      { path: "/admin/classes", element: <AdminClasses /> },
      { path: "/admin/settings", element: <AdminSettings /> },

      // Teacher
      { path: "/teacher/dashboard", element: <TeacherDashboard /> },
      { path: "/teacher/courses", element: <TeacherCourses /> },
      { path: "/teacher/courses/:id", element: <TeacherCourseDetail /> },
      { path: "/teacher/assignments", element: <TeacherAssignments /> },
      { path: "/teacher/submissions", element: <TeacherSubmissions /> },
      { path: "/teacher/ai-analytics", element: <TeacherAIAnalytics /> },
      { path: "/teacher/profile", element: <StudentProfile /> },

      // Student
      { path: "/student/dashboard", element: <StudentDashboard /> },
      { path: "/student/catalog", element: <StudentCatalog /> },
      { path: "/student/courses/:id", element: <StudentCourseDetail /> },
      { path: "/student/assignments", element: <StudentAssignments /> },
      { path: "/student/grades", element: <StudentGrades /> },
      { path: "/student/profile", element: <StudentProfile /> },
    ],
  },
]);
