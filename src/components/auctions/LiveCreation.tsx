"use client";
import { useState } from "react";
import RadioButton from "@/components/ui/radio/RadioButton";
import PreviousNextBtn from "../ui/PreviousNextBtn";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { setCategoryLiveCreation } from "@/redux/slices/auctionSlice";

interface LiveCreationSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const LiveCreationSection: React.FC<LiveCreationSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const category_live = useSelector<RootState>(
    (state) => state.auction.categoryLiveCreation
  ) as string;

  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState(category_live);
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    file: "",
    description: "",
  });

  const handleRadioClick = (option: string) => {
    setSelectedOption(option);
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = async () => {
    const newErrors = {
      file:
        selectedOption === "PreCreated" && !fileName ? "File is required." : "",
      description:
        selectedOption === "PreCreated" && !description.trim()
          ? "Description is required."
          : "",
    };

    setErrors(newErrors);
    const isValid = Object.values(newErrors).every((error) => !error);
    if (!isValid) {
      return;
    }

    dispatch(setCategoryLiveCreation(selectedOption));

    if (selectedOption === "PreCreated" && file) {
      try {
        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        const pinataApiKey = process.env.NEXT_PUBLIC_PINATA_API_KEY;
        const pinataSecretApiKey = process.env.NEXT_PUBLIC_PINATA_API_SECRET;

        // Upload file to Pinata
        const fileResponse = await axios.post(
          "https://api.pinata.cloud/pinning/pinFileToIPFS",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              pinata_api_key: pinataApiKey,
              pinata_secret_api_key: pinataSecretApiKey,
              "ngrok-skip-browser-warning": "69420",
            },
          }
        );

        const fileHash = fileResponse.data.IpfsHash;

        // Upload description to Pinata
        const metadata = {
          description,
          fileHash,
        };

        const jsonResponse = await axios.post(
          "https://api.pinata.cloud/pinning/pinJSONToIPFS",
          metadata,
          {
            headers: {
              "Content-Type": "application/json",
              pinata_api_key: pinataApiKey,
              pinata_secret_api_key: pinataSecretApiKey,
              "ngrok-skip-browser-warning": "69420",
            },
          }
        );
        const jsonHash = jsonResponse.data.IpfsHash;

        console.log("File uploaded successfully:", fileHash);
        console.log("Metadata uploaded successfully:", jsonHash);

        setLoading(false);

        handleNextBtn();
      } catch (error) {
        console.error("Error uploading to IPFS:", error);
      }
    } else {
      handleNextBtn();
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

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
        <p className="text-page-title text-center mb-4 md:mb-6">
          Categorize the Live Creation
        </p>

        <div className="flex flex-col w-full md:w-[808px] h-auto border border-[#01010133] rounded-xl sm:rounded-2xl px-3 sm:px-8 py-8 gap-3">
          <span className="text-20">
            Is this a live creation or was it pre-created?
          </span>
          <div className="flex flex-col gap-5">
            <RadioButton
              label="Live"
              hashtag="#Live Creation"
              description="( New IP )"
              isSelected={selectedOption === "Live"}
              onClick={() => handleRadioClick("Live")}
            />

            <RadioButton
              label="Pre-created"
              description="( existing IP )"
              isSelected={selectedOption === "PreCreated"}
              onClick={() => handleRadioClick("PreCreated")}
            />
            {selectedOption === "PreCreated" && (
              <div className="flex">
                <div className="flex flex-col gap-5 ml-7">
                  <div className="flex flex-col gap-2">
                    <p className="text-20">
                      Submit evidence of creation/invention (e.g, pre-created
                      song, drawing, invention notes)
                    </p>
                    <label
                      htmlFor="file-upload"
                      className="text-cyan-400 text-lg font-medium py-1 rounded-md underline"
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
                  <div className="flex flex-col gap-3">
                    <div className="text-20">Describe evidence</div>
                    <textarea
                      className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[150px]"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                    {errors.description && (
                      <p className="mt-2 text-red-500 text-sm">
                        {errors.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
        isLoading={loading}
      />
    </>
  );
};

export default LiveCreationSection;
