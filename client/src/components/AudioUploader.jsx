import { useState } from "react";
import { supabase } from "../lib/supabase";
import axios from "axios"
import { FileInput, HelperText, Label, Button } from "flowbite-react";
import { Spin } from "./Spinner";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom"; // Ensure this is imported at the top of your file

export default function AudioUploadComponent() {
  const [file, setFile] = useState(null);
  const [ isLoading , setIsLoading] = useState(false)

  const navigate = useNavigate();

  const uploadAudio = async () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setIsLoading(true);

    try {
      const fileName = `${Date.now()}-${file.name}`;

      console.time("total");
      console.time("upload");

      // 1. Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("khutbah-audio")
        .upload(fileName, file);

      console.timeEnd("upload");

            console.log(
        "File Size:",
        (file.size / 1024 / 1024).toFixed(2),
        "MB"
      );

      if (uploadError) {
        throw new Error(`Supabase Upload Failed: ${uploadError.message}`);
      }

      console.time("publicUrl");

      // 2. Get Public URL
      const { data: publicUrlData } = supabase.storage
        .from("khutbah-audio")
        .getPublicUrl(fileName);

      console.timeEnd("publicUrl");
      

      if (!publicUrlData?.publicUrl) {
        throw new Error("Failed to generate public URL from storage.");
      }

      const publicUrl = publicUrlData.publicUrl;

      console.time("save-db");


      // 3. Save reference to local Express backend
      await axios.post("http://localhost:5000/api/khutbahs", {
        title: file.name,
        audio_url: publicUrl,
      });

      console.timeEnd("save-db");
      console.timeEnd("total");

      // 4. Success handling & navigation
      toast.success("Audio Uploaded Successfully!");
      
      // Smooth delay so the user can see the success toast before redirecting
      setTimeout(() => {
        navigate("/khutbahs");
      }, 1500);

    } catch (error) {
      console.error("Upload process failed:", error);
      // Display the exact error message to help you debug quickly
      toast.error(error.message || "Something went wrong during upload");
    } finally {
      // This always runs, ensuring the loading spinner turns off even if an error occurs
      setIsLoading(false);
    }
  };


  return (
    <div className="max-w-md p-4">
      <Label className="mb-2 block" htmlFor="audio-file-upload">
        Upload Audio File
      </Label>
      
     <FileInput 
  className="!bg-black text-gray-300"
  id="audio-file-upload" 
  accept="audio/*, .mpeg, audio/mpeg"
  onChange={(e) => setFile(e.target.files[0])}
/>

      
      <HelperText className="mt-1">
      Audio files only.
      </HelperText>

      <Button 
        className="mt-4 !bg-black" 
        color="blue" 
        onClick={uploadAudio}
        disabled={!file || isLoading}
      >
          {isLoading ? (
          <>
            <Spin />
            <span className="pl-3">Uploading...</span>
          </>
        ) : (
          "Upload"
        )}
      </Button>
    </div>
  );
}