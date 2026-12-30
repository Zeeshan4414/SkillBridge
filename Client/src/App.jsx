import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "motion/react";
import AuthLayout from "./auth/authLayout";
import Register from "./auth/register";
import Login from "./auth/login";
import ProtectedRoute from "./components/protectedRoutes";
import Dashboard from "./pages/dashboard";
import Unauthorized from "./pages/unAuthorized";
import NotFound from "./pages/notFound";
import CreateProject from "./pages/projects/createProject";
import ProjectsList from "./pages/projects/projectLists";
import EditProject from "./pages/projects/updateProject";
import GlobalLoader from "./components/globalLoader";
import { pageTransition } from "./lib/motion";

function Page({ children }) {
  return (
    <Motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </Motion.div>
  );
}

function App() {
  const location = useLocation();

  return (
    <>
      <GlobalLoader />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          {/* Shared auth shell: stage persists across login/register,
              only the form sheet slides (see authLayout.jsx). */}
          <Route element={<AuthLayout />}>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Route>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["user", "admin"]}>
                <Page><Dashboard /></Page>
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects"
            element={
              <ProtectedRoute allowedRoles={["user", "admin"]}>
                <Page><ProjectsList /></Page>
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/create"
            element={
              <ProtectedRoute allowedRoles={["user", "admin"]}>
                <Page><CreateProject /></Page>
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/edit/:id"
            element={
              <ProtectedRoute allowedRoles={["user", "admin"]}>
                <Page><EditProject /></Page>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin-panel"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Page>
                  <h1 className="mt-10 text-center text-2xl">Admin Panel</h1>
                </Page>
              </ProtectedRoute>
            }
          />
          <Route path="/unauthorized" element={<Page><Unauthorized /></Page>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
