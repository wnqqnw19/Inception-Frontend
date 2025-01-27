"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import { useEffect, useState } from "react";
import { uploadToPinata } from "@/utils/pinata"; // Ensure this is correct

type onCloseProps = {
  onClose: () => void;
};

const FileUploadBeforeAuctionModal = ({ onClose }: onCloseProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [name, setName] = useState<string>("");
  const [link, setLink] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [errors, setErrors] = useState({
    file: "",
    name: "",
    description: "",
  });

  const uploadAssetToIPFS = async () => {
    if (!fileName) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        file: "Please upload a file",
      }));
      return;
    }

    const fileInput = document.getElementById(
      "file-upload"
    ) as HTMLInputElement;
    const file = fileInput?.files?.[0];

    if (!file) {
      setErrors((prevErrors) => ({ ...prevErrors, file: "File is missing" }));
      return;
    }

    // const metadata = JSON.stringify({
    //   name,
    //   description,
    //   externalLink: link || "",
    // });

    const formData = new FormData();
    // formData.append("file", file);
    // formData.append("pinataMetadata", metadata);

    for (let [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }

    try {
      formData.append("file", file);
      const fileHash = await uploadToPinata(formData);
      console.log(fileHash);

      const metadata = {
        name,
        description,
        link,
        fileHash,
      };

      const assetHash = await uploadToPinata(metadata);
      return assetHash;
    } catch (error) {
      console.error("Error uploading to IPFS:", error);
      return null;
    }
  };

  const handleDoneClick = async () => {
    const newErrors = {
      file: fileName ? "" : "Please upload a file.",
      name: name.trim() ? "" : "Name is required.",
      description: description.trim() ? "" : "Description is required.",
    };

    setErrors(newErrors);

    const isValid = Object.values(newErrors).every((error) => !error);
    if (isValid) {
      const ipfsHash = await uploadAssetToIPFS();

      if (ipfsHash) {
        console.log("File uploaded to IPFS:", ipfsHash);
        onClose();
      } else {
        console.error("Failed upload to IPFS");
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setErrors((prevErrors) => ({ ...prevErrors, file: "" }));
    }
  };

  useEffect(() => {
    console.log("file:", file);
    console.log("fileName:", fileName);
    console.log("name:", name);
    console.log("description:", description);
    console.log("link:", link);
  }, [file, fileName, name, description, link]);

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-fit px-3 sm:px-6 md:px-16 xl:px-[117px] py-10 bg-white rounded-2xl border-[1px] relative">
        <button
          className="absolute top-6 right-6 text-gray-600 hover:text-gray-800"
          onClick={onClose}
        >
          <Image
            src={ModalCancelIcon}
            alt="Cancel Modal"
            width={20}
            height={20}
          />
        </button>
        <div className="flex justify-center">
          <p className="text-2xl leading-[38px] font-bold py-10 mx-auto">
            File Upload Before Auction
          </p>
        </div>
        <div className="flex flex-col gap-8 items-start w-fit lg:w-[809px] p-8 rounded-2xl border-[1px] border-[#00000033]">
          <div className="flex flex-col gap-1 w-full">
            <p className="text-sm sm:text-base leading-6 sm:leading-[26px] font-normal text-[#00000090]">
              File Upload
            </p>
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
                    JPG, PNG, GIF, MP4, WEBM, MP3, WAV, OGG, GLB or GLTF, file
                    size no more than 100MB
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

          <div className="flex flex-col items-start w-full gap-1">
            <label
              htmlFor="Name"
              className="text-base leading-[26px] font-normal text-[#00000090]"
            >
              Name
            </label>
            <input
              type="text"
              className="w-full p-3 border rounded-md border-gray-300 outline-orange-300"
              placeholder="Text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && (
              <p className="mt-2 text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          <div className="flex flex-col items-start w-full gap-1">
            <label
              htmlFor="Name"
              className="text-base leading-[26px] font-normal text-[#00000090]"
            >
              External link
            </label>
            <input
              type="text"
              className="w-full p-3 border rounded-md border-gray-300 outline-orange-300"
              placeholder="Text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <p className="text-base leading-[26px] font-normal text-[#00000090]">
              {`Inception will include a link to this URL on this item's detail
              page, so that users can click to learn more about it. You are
              welcome to link to your own webpage with more details.`}
            </p>
          </div>

          <div className="flex flex-col items-start w-full gap-1">
            <label
              htmlFor="Name"
              className="text-base leading-[26px] font-normal text-[#00000090]"
            >
              Description
            </label>
            <textarea
              className="w-full h-[92px] p-3 border rounded-md border-gray-300 outline-orange-300"
              placeholder="Text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            {errors.description && (
              <p className="mt-2 text-red-500 text-sm">{errors.description}</p>
            )}
            <p className="text-base leading-[26px] font-normal text-[#00000090]">
              {`The description will be included on the item's detail page
              underneath its image. Markdown syntax is supported.`}
            </p>
          </div>
        </div>

        <div className="flex justify-center sm:justify-end mt-12">
          <button
            onClick={handleDoneClick}
            className="w-[89px] h-[39px] bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] cursor-pointer rounded-full px-6 py-[9px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileUploadBeforeAuctionModal;
