interface ErrorProps {
  error: string;
}

const ErrorMessage = ({ error }: ErrorProps) =>
  error && <p className="text-red-500 text-sm mt-1">{error}</p>;

export default ErrorMessage;
