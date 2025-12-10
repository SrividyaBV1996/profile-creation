import { PreviewHeaderType } from "../../types/createProfile";
import { Person } from "@mui/icons-material";

const PreviewHeader = ({ profileData }: PreviewHeaderType) => {
  return (
    <div className="flex gap-8 border-2 rounded-md p-4 justify-between">
      <div className="flex gap-8 items-center">
        <div className="flex items-center justify-center">
          {profileData?.profilePicture ? (
            <img
              src={profileData?.profilePicture}
              alt="Profile Preview"
              className="w-32 h-32 object-cover rounded-full"
            />
          ) : (
            <div className="rounded-full bg-slate-300 border w-20 h-20 flex justify-center items-center">
              <Person className="!w-16 !h-16" />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2 text-start">
          <p className="font-bold text-3xl">
            {profileData?.firstName + " " + profileData?.lastName}
            <span className="font-medium text-lg pl-3">{profileData?.gender === "male" ? "He/Him" : "She/Her"}</span>
          </p>
          {profileData?.currentlyWorking && (
            <div className="flex flex-col gap-2">
              <p className="font-normal text-xl">{profileData?.occupation}</p>
              <p className="font-normal text-lg">{profileData?.company}</p>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-3 text-start">
        <p className="font-bold text-2xl">
          {profileData?.educationalQualification}
        </p>
        <p className="font-normal text-xl">
          {profileData?.schoolOrCollegeName}
        </p>
      </div>
    </div>
  );
};

export default PreviewHeader;
