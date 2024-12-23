"use client";

import Image from "next/image";
import Logo from "@/assets/images/landing/logo.svg";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PreviousNextBtn from "@/components/ui/PreviousNextBtn";
interface FormData {
  documentType: string;
  governmentId: string;
}

const KyCAMLPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    documentType: "",
    governmentId: "",
  });

  const [fileName, setFileName] = useState<string | null>(null);
  const [documentType, setDocumentType] = useState<string>("");
  const [governamenId, setGovernamenId] = useState<string>("");
  const [errors, setErrors] = useState({
    file: "",
    documentType: "",
    governamenId: "",
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setFileName(file.name);
      setErrors((prevErrors) => ({ ...prevErrors, file: "" }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClickPreviousButton = () => {
    router.push("/auth/signup_type");
  };

  const handleClickNextButton = () => {
    // const newErrors = {
    //   file: fileName ? "" : "Please upload a file.",
    //   documentType: documentType.trim() ? "" : "Document Type is required.",
    //   governamenId: governamenId.trim() ? "" : "Government ID is required.",
    // };

    // setErrors(newErrors);
    router.push("/auction/create");
  };

  return (
    <>
      {/* Header  */}
      <div className="flex justify-center items-center z-50 fixed top-0 w-full bg-black">
        <div className="flex items-center w-full xl:w-[1440px] max-w-[1440px] mx-auto h-[70px] sm:h-[100px] z-30 px-10 xl:px-[136px] justify-center">
          <Image
            src={Logo}
            alt="Logo"
            className="w-[137px] sm:w-[209px] h-[35px] sm:h-[53px]"
          />
        </div>
      </div>

      {/* Main */}
      <div className="container pt-9 sm:pt-11 mx-auto z-30 relative sm:mt-[100px]">
        <div className="max-w-[764px] mx-auto px-4 lg:px-0 flex flex-col gap-3">
          <div className="flex flex-col gap-16">
            <p className="text-32 text-center">Verify your identity</p>

            <div className="flex flex-col gap-8 items-start w-fit lg:w-[764px] py-8">
              <div className="w-full flex gap-8 justify-between">
                {/* Document Type */}
                <div className="flex flex-col gap-1">
                  <label className="block text-20">Select document type</label>
                  <select
                    name="documentType"
                    value={formData.documentType}
                    onChange={handleChange}
                    className={`mt-1 block w-[356px] h-[42px] border ${
                      errors.file ? "border-red-500" : "border-gray-300"
                    } border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:border-orange-300`}
                  >
                    <option value="Passport">Passport</option>
                    <option value="Driver License">Driver License</option>
                  </select>
                  {errors.documentType && (
                    <p className="mt-2 text-red-500 text-sm">
                      {errors.documentType}
                    </p>
                  )}
                </div>
                {/* Government ID number */}
                <div className="flex flex-col w-[365px] gap-1">
                  <label htmlFor="governmentId" className="text-20">
                    Government ID number
                  </label>
                  <input
                    type="text"
                    name="governmentId"
                    className="w-full h-[42px] p-3 border rounded-md border-gray-300 outline-orange-300"
                    placeholder="XXXXXXXXXXXXXXXXX"
                    value={formData.governmentId}
                    onChange={handleChange}
                  />
                  {errors.governamenId && (
                    <p className="mt-2 text-red-500 text-sm">
                      {errors.governamenId}
                    </p>
                  )}
                </div>
              </div>

              {/* File Upload */}
              <div className="flex flex-col gap-1 w-full">
                <p className="text-20">File Upload</p>
                <div className="border-[1px] border-dashed border-[#00000040] rounded-md p-[50px] text-center flex flex-col items-center justify-center gap-6">
                  <Image
                    src="/creator/upload-cloud.svg"
                    alt="Upload Cloud"
                    width={44}
                    height={44}
                  />
                  <div className="flex flex-col gap-[22px] max-w-[350px]">
                    <div className="flex flex-col gap-[11px]">
                      <p className="text-black text-[14px] leading-[22px] font-medium">
                        Select a file or drag and drop here
                      </p>
                      <p className="text-[#00000070] text-[14px] leading-[22px] font-medium">
                        JPG, PNG, GIF, MP4, WEBM, MP3, WAV, OGG, GLB or GLTF,
                        file size no more than 100MB
                      </p>
                    </div>
                    <label
                      htmlFor="file-upload"
                      className="text-[#F26423] text-[14px] leading-[22px] font-medium px-4 py-1 rounded-md underline"
                    >
                      Upload a file
                    </label>
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                      accept=".jpg,.png,.gif,.mp4,.webm,.mp3,.wav,.ogg,.glb,.gltf"
                      onChange={handleFileChange}
                    />
                    {fileName && (
                      <p className="mt-4 text-gray-600">
                        Selected file: {fileName}
                      </p>
                    )}
                    {errors.file && (
                      <p className="mt-2 text-red-500 text-sm">{errors.file}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Next Button */}
          <PreviousNextBtn
            handleClickPreviousBtn={handleClickPreviousButton}
            handleClickNextBtn={handleClickNextButton}
          />
        </div>
      </div>
    </>
  );
};

export default KyCAMLPage;
