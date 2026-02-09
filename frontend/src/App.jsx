import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./auth/ProtectedRoute";
import RecruiterLayout from "./layout/RecruiterLayout";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import BusinessUnits from "./pages/recruiter/BusinessUnits";
import Jobs from "./pages/recruiter/Jobs";
import CreateJob from "./pages/recruiter/CreateJob";
import Pipeline from "./pages/recruiter/Pipeline";
import AddNewCandidate from "./pages/recruiter/AddNewCandidate";
import AddExistingCandidate from "./pages/recruiter/AddExistingCandidate";
import Candidates from "./pages/recruiter/Candidates";
import JobsDashboard from "./pages/recruiter/jobs/JobsDashboard";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/recruiter"
          element={
            <ProtectedRoute roles={["ADMIN", "RECRUITER"]}>
              <RecruiterLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<RecruiterDashboard />} />
          <Route path="business-units" element={<BusinessUnits />} />
          <Route path="jobs" element={<JobsDashboard/>} />
          <Route path="/recruiter/jobs/create" element={<CreateJob />} />
          <Route path="pipeline" element={<Pipeline />} />
          <Route path="pipeline/:jobId/add-new" element={<AddNewCandidate />} />
          <Route path="/recruiter/candidates" element={<Candidates/>} />
          <Route
  path="pipeline/:jobId/add-existing"
  element={<AddExistingCandidate />}
/>

        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <div>Admin Dashboard</div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
