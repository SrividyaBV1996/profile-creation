import { useEffect, useState } from "react";
import { showToastMessage } from "../redux/slices/toastMessageSlice";
import { useAppDispatch } from "../redux/hooks";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

export const useImageUpload = (
  initialImage: string | null | undefined,
  dispatch: ReturnType<typeof useAppDispatch>
) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    setImagePreview(initialImage || null);
  }, [initialImage]);

  const validateFile = (file: File): boolean => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      dispatch(
        showToastMessage({
          message: "Please upload only PNG, JPG, or JPEG images",
          severity: "error",
        })
      );
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      dispatch(
        showToastMessage({
          message: "File size should not exceed 5MB",
          severity: "error",
        })
      );
      return false;
    }

    return true;
  };

  const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    setFieldValue: (field: string, value: any) => void
  ) => {
    const file = event?.target?.files?.[0];

    if (file && validateFile(file)) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFieldValue("profilePicture", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (setFieldValue: (field: string, value: any) => void) => {
    setImagePreview(null);
    setFieldValue("profilePicture", "");
  };

  return { imagePreview, handleImageUpload, handleRemoveImage };
};