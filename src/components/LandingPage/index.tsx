import {
  AccessTimeOutlined,
  Person,
  TaskAltOutlined,
} from "@mui/icons-material";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { profileCreationFeatures } from "../../constants";

const LandingPage = () => {
  const navigate = useNavigate();

  // function to handle the 'Create Profile' button click
  const handleNavigateToCreateProfile = () => {
    navigate("/create-profile");
  };

  return (
    <div className="rounded-md border border-black bg-white text-center p-10 flex flex-col gap-4 w-3/4 items-center">
      <p className="text-blue-600 font-bold text-4xl uppercase">
        Welcome to Profile Creation!!
      </p>
      <div className="w-32 h-32 rounded-full bg-[#D1E0F8] flex items-center justify-center">
        <Person className="!w-24 !h-24" />
      </div>
      <p className="text-xl font-bold">
        Create your profile to unlock the features
      </p>
      <div className="flex flex-col items-start gap-3 mx-auto w-fit">
        {profileCreationFeatures?.map((feature) => (
          <div key={feature?.id} className="flex items-start gap-2">
            <TaskAltOutlined
              className="w-4 h-4 flex-shrink-0"
              color="primary"
            />
            <p className="font-medium text-lg">{feature?.title}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto w-full flex flex-col items-center gap-3">
        <Button
          variant="contained"
          className="w-1/3 rounded-md !font-medium !text-lg"
          onClick={handleNavigateToCreateProfile}
        >
          Create Profile
        </Button>
        <div className="flex gap-2">
          <p className="text-md">It takes only 2 minutes</p>
          <AccessTimeOutlined fontSize="small" />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
