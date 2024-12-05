import ErrorMessage from "./ErrorMessage";

interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  error: string;
  options: string[];
  required: boolean;
}

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options,
  error,
  required = false,
}: SelectFieldProps) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-600">*</span>}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className={`mt-1 block w-full border ${
        error ? "border-red-500" : "border-gray-300"
      } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
    >
      <option value=""></option>
      {/* {options.map((option: string, index: number) => (
        <option key={index} value={option.value}>
          {option.label}
        </option>
      ))} */}
    </select>
    <ErrorMessage error={error} />
  </div>
);

export default SelectField;
