"use client";
import { useState } from "react";
import RadioButton from "@/components/ui/radio/RadioButton";
import PreviousNextBtn from "../PreviousNextBtn";

interface LiveCreationSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const LiveCreationSection: React.FC<LiveCreationSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState("");
  const [description, setDescription] = useState<string>("");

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

  const handleClickNextBtn = () => {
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
    if (isValid) {
      handleNextBtn();
    } else {
      return;
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setFileName(file.name);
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
      />
    </>
  );
};

export default LiveCreationSection;
