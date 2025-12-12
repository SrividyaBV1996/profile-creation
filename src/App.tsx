import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import { lazy } from "react";

const CreateProfile = lazy(() => import("./components/CreateProfile"));
const ProfileSuccess = lazy(() => import("./components/ProfileSuccess"));
const ViewProfile = lazy(() => import("./components/ViewProfile"));
const EditProfile = lazy(() => import("./components/EditProfile"));

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col items-center justify-center min-h-[100vh] p-4 text-center">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="create-profile" element={<CreateProfile />} />
          <Route path="profile-success" element={<ProfileSuccess />} />
          <Route path="view-profile" element={<ViewProfile />} />
          <Route path="edit-profile" element={<EditProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
