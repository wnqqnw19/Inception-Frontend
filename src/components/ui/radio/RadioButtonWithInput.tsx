import { useState } from "react";
import RadioButton from "./RadioButton";
import Image from "next/image";

type RadioButtonWithInputProps = {
  label: string;
  placeholder?: string;
  type?: "textarea" | "file" | "number";
};

const RadioButtonWithInput = ({
  label,
  placeholder,
  type,
}: RadioButtonWithInputProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setFileName(file.name);
    }
  };

  const handleRadioSelect = () => {
    setIsSelected(!isSelected);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <RadioButton
          isSelected={isSelected}
          label={label}
          onClick={handleRadioSelect}
        />
      </div>
      {isSelected && (
        <>
          {type === "textarea" && (
            <textarea
              className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
              placeholder={placeholder}
            />
          )}
          {type === "file" && (
            <div className="border-2 border-gray-300 rounded-md p-6 text-center flex flex-col items-center justify-center gap-6">
              <Image
                src="/creator/upload-cloud.svg"
                alt="Upload Cloud"
                width={44}
                height={44}
              />
              <div className="flex flex-col gap-[22px]">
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
                  onChange={handleFileChange}
                  accept=".jpg,.png,.gif,.mp4,.webm,.mp3,.wav,.ogg,.glb,.gltf"
                />
                {fileName && (
                  <p className="mt-4 text-gray-600">
                    Selected file: {fileName}
                  </p>
                )}
              </div>
            </div>
          )}
          {type === "number" && (
            <input
              type="number"
              className="w-full p-3 border rounded-md border-gray-300 outline-orange-300"
              placeholder="Enter quantity"
              min="0"
              step="1"
            />
          )}
        </>
      )}
    </div>
  );
};

export default RadioButtonWithInput;
