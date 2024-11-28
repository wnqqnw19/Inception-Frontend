import RadioButton from "./RadioButton";

type SingleSelectRadioButtonProps = {
  options: string[];
  selectedOption: string | null;
  onChange: (option: string) => void;
  className?: string;
};

const SingleSelectRadioButton = ({
  options,
  selectedOption,
  className,
  onChange,
}: SingleSelectRadioButtonProps) => {
  return (
    <div className={`flex flex-col gap-4 ${className || ""}`}>
      {options.map((option) => (
        <RadioButton
          key={option}
          isSelected={selectedOption === option}
          label={option}
          onClick={() => onChange(option)}
        />
      ))}
    </div>
  );
};

export default SingleSelectRadioButton;
