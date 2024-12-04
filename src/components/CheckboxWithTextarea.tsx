type CheckboxWithTextareaProps = {
  label: string;
  placeholder?: string;
  isChecked: boolean;
  onCheck: () => void;
  onTextareaChange: (value: string) => void;
  textareaValue: string;
};

const CheckboxWithTextarea = ({
  label,
  placeholder,
  isChecked,
  onCheck,
  onTextareaChange,
  textareaValue,
}: CheckboxWithTextareaProps) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-4 items-center">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={onCheck}
          className="w-5 h-5"
        />
        <label className="text-20 max-w-[706px]">{label}</label>
      </div>
      {isChecked && (
        <div className="flex">
          <div className="w-8"></div>
          <textarea
            className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
            placeholder={placeholder}
            value={textareaValue}
            onChange={(e) => onTextareaChange(e.target.value)}
          />
        </div>
      )}
    </div>
  );
};

export default CheckboxWithTextarea;
