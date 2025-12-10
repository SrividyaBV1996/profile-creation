import { Person } from "@mui/icons-material";
import { Button } from "@mui/material";
import { ProfileImageUploadProps } from "../../types/createProfile";

const ALLOWED_FILE_EXTENSIONS = ".png,.jpg,.jpeg";

const ProfileImageUpload = ({
  imagePreview,
  onImageUpload,
  onRemoveImage,
}: ProfileImageUploadProps) => (
  <div className="col-span-12 flex flex-col gap-3 items-center justify-center">
    <div className="flex rounded-full bg-slate-300 border w-32 h-32 items-center justify-center">
      {imagePreview ? (
        <img
          src={imagePreview}
          alt="Profile Preview"
          className="w-32 h-32 object-cover rounded-full"
        />
      ) : (
        <Person className="!w-24 !h-24" />
      )}
    </div>
    {imagePreview ? (
      <div className="flex gap-2 justify-center">
        <Button variant="contained" color="error" onClick={onRemoveImage}>
          Remove Photo
        </Button>
        <input
          type="file"
          id="photo-upload"
          accept={ALLOWED_FILE_EXTENSIONS}
          onChange={onImageUpload}
          style={{ display: "none" }}
        />
        <label htmlFor="photo-upload">
          <Button variant="contained" component="span">
            Update Photo
          </Button>
        </label>
      </div>
    ) : (
      <div className="flex flex-col gap-2">
        <input
          type="file"
          id="photo-upload"
          accept={ALLOWED_FILE_EXTENSIONS}
          onChange={onImageUpload}
          style={{ display: "none" }}
        />
        <label htmlFor="photo-upload">
          <Button variant="contained" component="span">
            Upload Photo
          </Button>
        </label>
        <p className="font-normal text-sm text-center">
          Max 5MB • JPG, JPEG, PNG
        </p>
      </div>
    )}
  </div>
);

export default ProfileImageUpload;
