import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import ProfileSuccess from "./components/ProfileSuccess";
import ViewProfile from "./components/ViewProfile";
import CreateProfile from "./components/CreateProfile";
import EditProfile from "./components/EditProfile";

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
