import RadioButton from "./RadioButton";

type RadioButtonWithTextareaProps = {
  label: string;
  placeholder?: string;
  isSelected: boolean;
  onSelect: () => void;
};

const RadioButtonWithTextarea = ({
  label,
  placeholder,
  isSelected,
  onSelect,
}: RadioButtonWithTextareaProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <RadioButton isSelected={isSelected} label={label} onClick={onSelect} />
      </div>
      {isSelected && (
        <div className="flex">
          <div className="w-8"></div>
          <textarea
            className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
            placeholder={placeholder}
          />
        </div>
      )}
    </div>
  );
};

export default RadioButtonWithTextarea;
