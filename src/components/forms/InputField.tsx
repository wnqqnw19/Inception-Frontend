import ErrorMessage from "./ErrorMessage";

interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  placeholder: string;
  error: string;
  type: string;
  required: boolean;
}

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
  required = false,
}: InputFieldProps) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-600">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`mt-1 block w-full border ${
        error ? "border-red-500" : "border-gray-300"
      } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
    />
    <ErrorMessage error={error} />
  </div>
);

export default InputField;
