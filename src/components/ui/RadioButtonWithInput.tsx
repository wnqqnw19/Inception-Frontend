
import { useState } from "react";
import RadioButton from "./radio-button";

type RadioButtonWithInputProps = {
  label: string;
  placeholder: string;
};

const RadioButtonWithInput = ({ label, placeholder }: RadioButtonWithInputProps) => {
  const [isSelected, setIsSelected] = useState(false);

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
        <textarea
          className="w-full p-3 border rounded-md border-gray-300"
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

export default RadioButtonWithInput;
