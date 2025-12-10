import { Button, CircularProgress } from "@mui/material";
import { PreviewType } from "../../types/createProfile";
import ContactCard from "./ContactCard";
import PreviewHeader from "./PreviewHeader";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../redux/hooks";
import { setProfileFormValues } from "../../redux/slices/profileSlice";

const Preview = ({ profileData, handlePrevious, isView = false, isEdit = false }: PreviewType) => {
  const [isLoading, setIsLoading] = useState(false); // state to capture the loading of Profile creation
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // function to handle 'Create Profile' button click
  const handleCreateProfile = async () => {
    dispatch(setProfileFormValues(profileData));
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000)); // wait for 2 seconds
    navigate(`/profile-success?isEdit=${isEdit}`); // navigate to profile creation success page
  };

  // function to handle 'Edit Profile' button click in case of editing the Profile
  const handleOnClickEditProfile = () => {
    navigate("/edit-profile");
  }

  return (
    <div className="flex flex-col gap-6">
      <PreviewHeader profileData={profileData} />
      <ContactCard profileData={profileData} />
      <div className="flex flex-col gap-4 text-start border-2 rounded-md p-4">
        <p className="font-bold text-lg">About</p>
        <p>{profileData?.bio}</p>
      </div>
      <div className="mt-6 flex justify-end gap-4">
        {isView ? (
          <Button
            variant="contained"
            color="primary"
            onClick={handleOnClickEditProfile}
            disabled={isLoading}
          >
            Edit Profile
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              color="primary"
              onClick={() => handlePrevious?.(profileData)}
              disabled={isLoading}
            >
              Previous
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleCreateProfile}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <CircularProgress
                    size={20}
                    color="inherit"
                    className="mr-2"
                  />
                  {isEdit ? "Updating..." : "Creating..."}
                </>
              ) : (
                isEdit ? "Update Profile" : "Create Profile"
              )}
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default Preview;
