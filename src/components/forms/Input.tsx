interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
  register: any;
  error?: string;
}

const Input = ({
  label,
  type = "text",
  placeholder,
  register,
  error,
}: InputProps) => {
    return (
    <div>
      <label htmlFor="">{label}</label>
      <input type={type} placeholder={placeholder} {...register} className="" />
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
    </div>
  );
};

export default Input;
