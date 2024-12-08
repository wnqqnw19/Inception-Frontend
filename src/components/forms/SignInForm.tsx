"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const API_BASE_URL = "http://127.0.0.1:5000/api";

interface FormData {
  email: string;
  password: string;
}

const SignInForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    // Fixed email validation regex
    if (!formData.email) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format.";

    if (!formData.password) newErrors.password = "Password is required.";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    setErrors(newErrors);

    // Return true if no errors exist
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // const handleSubmit = async (): Promise<boolean> => {
  //   if (!validateForm()) return false;

  //   try {
  //     setLoading(true);
  //     const response = await fetch(`${API_BASE_URL}/auth/signin`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     if (!response.ok) {
  //       throw new Error("Failed to sign in");
  //     }

  //     const data = await response.json();

  //     const { token, role } = data;

  //     localStorage.setItem("token", token);
  //     localStorage.setItem("role", role);

  //     if (role === "Creator") {
  //       toast.success("Sign-in successful!");
  //       router.push("/auction/create");
  //       console.log("creator notification");
  //     } else if (role === "Buyer") {
  //       toast.success("Sign-in successful!");
  //       router.push("/auction/bidder");
  //       console.log("buyer notification");
  //     }

  //     return true; // Return true on successful sign-in
  //   } catch (error: any) {
  //     toast.error(error.message || "Something went wrong. Please try again.");
  //     return false; // Return false on error
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleClickSignIn = async () => {
  //   await handleSubmit();
  // };

  const handleShowSignUpPage = () => {
    router.push("/auth/signup");
  };

  return (
    <div className="flex flex-col gap-3 max-w-3xl w-[400px] mx-auto px-5 sm:px-14 py-16 shadow-lg rounded-lg bg-white">
      <ToastContainer
        autoClose={2000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <form
        // onSubmit={(e) => {
        //   e.preventDefault();
        //   handleClickSignIn();
        // }}
        className=""
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
        <div className="flex flex-col gap-3">
          {/* Email and Phone */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`mt-1 block w-full border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Password and Confirm */}
        <div className="grid grid-cols-1 gap-4 my-4">
          <label className="block text-sm font-medium text-gray-700">
            Password <span className="text-red-600">*</span>
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`mt-1 block w-full border ${
              errors.password ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>
      </form>
      <div className="flex gap-2  my-7">
        <button
          // onClick={handleClickSignIn}
          className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
        >
          {loading ? "Login..." : "Login"}
        </button>
        <button
          onClick={handleShowSignUpPage}
          className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default SignInForm;
