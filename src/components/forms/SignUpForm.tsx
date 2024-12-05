"use client";

import { useEffect, useState } from "react";
import countries from "@/data/countries";
import { useRouter } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import Link from "next/link";

const API_BASE_URL = "http://127.0.0.1:5000/api";
interface FormData {
  firstName: string;
  middleName?: string;
  lastName: string;
  birthDate: {
    month: string;
    day: string;
    year: string;
  };
  gender: string;
  address: {
    street: string;
    street2?: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  email: string;
  phone: string;
  role: string;
  password: string;
  passwordConfirm: string;
  socials: {
    twitter: string;
    tiktok: string;
    instagram: string;
    facebook: string;
    youtube: string;
    linkedin: string;
    snapchat: string;
  };
}

const SignUpForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    middleName: "",
    lastName: "",
    birthDate: {
      month: "",
      day: "",
      year: "",
    },
    gender: "Male",
    address: {
      street: "",
      street2: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    },
    email: "",
    phone: "",
    role: "",
    password: "",
    passwordConfirm: "",
    socials: {
      twitter: "",
      tiktok: "",
      instagram: "",
      facebook: "",
      youtube: "",
      linkedin: "",
      snapchat: "",
    },
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.firstName) newErrors.firstName = "First name is required.";
    if (!formData.lastName) newErrors.lastName = "Last name is required.";
    if (
      !formData.birthDate.month ||
      !formData.birthDate.day ||
      !formData.birthDate.year
    )
      newErrors.birthDate = "Complete birth date is required.";
    if (!formData.gender) newErrors.gender = "Gender is required.";
    if (!formData.address.street)
      newErrors.street = "Street address is required.";
    if (!formData.address.city) newErrors.city = "City is required.";
    if (!formData.address.state)
      newErrors.state = "State/Province is required.";
    if (!formData.address.zip) newErrors.zip = "ZIP/Postal code is required.";
    if (!formData.address.country) newErrors.country = "Country is required.";
    if (!formData.email) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format.";
    if (!formData.phone) newErrors.phone = "Phone number is required.";
    if (!formData.role) newErrors.role = "Role is required.";
    if (!formData.password) newErrors.password = "Password is required.";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";
    if (formData.password !== formData.passwordConfirm)
      newErrors.passwordConfirm = "Passwords do not match.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name.includes("birthDate.")) {
      const [_, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        birthDate: { ...prev.birthDate, [field]: value },
      }));
    } else if (name.includes("address.")) {
      const [_, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [field]: value },
      }));
    } else if (name.includes("socials.")) {
      const [_, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        socials: { ...prev.socials, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  //   useEffect(() => {
  //     if (!validateForm()) return;
  //   }, [formData]);

  const handleSubmit = async (): Promise<boolean> => {
    if (!validateForm()) return false;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message);
        console.log(errorData.message)
        console.log("Error:", errorData);
        // alert("Failed to sign up. Please try again.");
        return false;
      }
      return true;
    } catch (error: any) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
      return false;
    }
  };

  const handleClickSignUp = async () => {
    const isSuccess = await handleSubmit();
    if (isSuccess) {
      toast.success("Signed up successfully!");
      router.push("/auction/create");
    }
  };

  return (
    <div className="flex flex-col gap-3 max-w-3xl mx-auto px-14 py-16 shadow-lg rounded-lg bg-white">
      <ToastContainer
        autoClose={2000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <form onSubmit={handleSubmit} className="">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
        <div className="flex flex-col gap-3">
          {/* Student Name */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                First Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={`mt-1 block w-full border ${
                  errors.firstName ? "border-red-500" : "border-gray-300"
                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                placeholder="First Name"
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Middle Name
              </label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Middle Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Last Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={`mt-1 block w-full border ${
                  errors.lastName ? "border-red-500" : "border-gray-300"
                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                placeholder="First Name"
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          {/* Birth Date and Gender */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Month <span className="text-red-600">*</span>
                </label>
                <select
                  name="birthDate.month"
                  value={formData.birthDate.month}
                  onChange={handleChange}
                  className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                    errors.month ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value=""></option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={String(i + 1).padStart(2, "0")}>
                      {String(i + 1).padStart(2, "0")}
                    </option>
                  ))}
                </select>
                {errors.month && (
                  <p className="text-red-500 text-sm mt-1">{errors.month}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Day <span className="text-red-600">*</span>
                </label>
                <select
                  name="birthDate.day"
                  value={formData.birthDate.day}
                  onChange={handleChange}
                  className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 ${
                    errors.day ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value=""></option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={String(i + 1).padStart(2, "0")}>
                      {String(i + 1).padStart(2, "0")}
                    </option>
                  ))}
                </select>
                {errors.day && (
                  <p className="text-red-500 text-sm mt-1">{errors.day}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Year <span className="text-red-600">*</span>
                </label>
                <select
                  name="birthDate.year"
                  value={formData.birthDate.year}
                  onChange={handleChange}
                  className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 ${
                    errors.year ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value=""></option>
                  {Array.from({ length: 100 }, (_, i) => (
                    <option
                      key={i}
                      value={String(new Date().getFullYear() - i)}
                    >
                      {String(new Date().getFullYear() - i)}
                    </option>
                  ))}
                </select>
                {errors.year && (
                  <p className="text-red-500 text-sm mt-1">{errors.year}</p>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Gender <span className="text-red-600">*</span>
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 ${
                  errors.gender ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              {errors.gender && (
                <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
              )}
            </div>
          </div>

          {/* Address */}
          <div className="flex flex-col gap-1 mb-4">
            <div className="flex flex-col gap-1">
              <label className="block text-sm font-medium text-gray-700">
                Address <span className="text-red-600">*</span>
              </label>
              <div className="flex flex-col gap-1">
                <input
                  type="text"
                  name="address.street"
                  value={formData.address.street}
                  onChange={handleChange}
                  className={`mt-1 block w-full border ${
                    errors.street ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="Street Address"
                />
                {errors.street && (
                  <p className="text-red-500 text-sm mt-1">{errors.street}</p>
                )}
              </div>
              <input
                type="text"
                name="address.street2"
                value={formData.address.street2}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 mb-2"
                placeholder="Street Address Line 2"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                {" "}
                <input
                  type="text"
                  name="address.city"
                  value={formData.address.city}
                  onChange={handleChange}
                  className={`mt-1 block w-full border ${
                    errors.city ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="City"
                />
                {errors.city && (
                  <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <input
                  type="text"
                  name="address.state"
                  value={formData.address.state}
                  onChange={handleChange}
                  className={`mt-1 block w-full border ${
                    errors.state ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="State"
                />
                {errors.state && (
                  <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <input
                  type="text"
                  name="address.zip"
                  value={formData.address.zip}
                  onChange={handleChange}
                  className={`mt-1 block w-full border ${
                    errors.zip ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                  placeholder="Postal / Zip Code"
                />
                {errors.zip && (
                  <p className="text-red-500 text-sm mt-1">{errors.zip}</p>
                )}
              </div>
            </div>
            {/* Countries */}
            <div className="w-full mt-1">
              <label
                htmlFor="country-select"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Country <span className="text-red-600">*</span>
              </label>
              <select
                name="address.country"
                value={formData.address.country}
                onChange={handleChange}
                className={`block w-full border border-gray-300 rounded-md bg-white py-2 px-3 shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                  errors.country ? "border-red-500" : "border-gray-300"
                } `}
              >
                {countries.map((country, index) => (
                  <option
                    key={index}
                    value={country.toLowerCase().replace(/\s+/g, "-")}
                  >
                    {country}
                  </option>
                ))}
              </select>
              {errors.country && (
                <p className="text-red-500 text-sm mt-1">{errors.country}</p>
              )}
            </div>
          </div>

          {/* Email and Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Gmail <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`mt-1 block w-full border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                placeholder="First Name"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`mt-1 block w-full border ${
                  errors.phone ? "border-red-500" : "border-gray-300"
                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                placeholder="First Name"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>
          </div>
          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Select Role <span className="text-red-600">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={`mt-1 block w-full border ${
                errors.phone ? "border-red-500" : "border-gray-300"
              } border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
            >
              <option value="Creator">Creator</option>
              <option value="Buyer">Buyer</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-sm mt-1">{errors.role}</p>
            )}
          </div>
          {/* Social */}
          <div className="flex flex-col gap-3 mt-5">
            <h3 className="text-sm font-medium text-gray-700">
              Socials (Optional)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Twitter
                </label>
                <input
                  type="text"
                  name="socials.twitter"
                  value={formData.socials.twitter}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Twitter"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  TikTok
                </label>
                <input
                  type="text"
                  name="socials.tiktok"
                  value={formData.socials.tiktok}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="TikTok"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Instagram
                </label>
                <input
                  type="text"
                  name="socials.instagram"
                  value={formData.socials.instagram}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Instagram"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Facebook
                </label>
                <input
                  type="text"
                  name="socials.facebook"
                  value={formData.socials.facebook}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Facebook"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  LinkedIn
                </label>
                <input
                  type="text"
                  name="socials.linkedin"
                  value={formData.socials.linkedin}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="LinkedIn"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  YouTube
                </label>
                <input
                  type="text"
                  name="socials.youtube"
                  value={formData.socials.youtube}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="YouTube"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  SnapChat
                </label>
                <input
                  type="text"
                  name="socials.snapchat"
                  value={formData.socials.snapchat}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="SnapChat"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Password and Confirm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
          <div>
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
              placeholder="First Name"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password Confirm <span className="text-red-600">*</span>
            </label>
            <input
              type="password"
              name="passwordConfirm"
              value={formData.passwordConfirm}
              onChange={handleChange}
              className={`mt-1 block w-full border ${
                errors.passwordConfirm ? "border-red-500" : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
              placeholder="First Name"
            />
            {errors.passwordConfirm && (
              <p className="text-red-500 text-sm mt-1">
                {errors.passwordConfirm}
              </p>
            )}
          </div>
        </div>

        {/* Sign Up Button */}
      </form>
      <button
        onClick={handleClickSignUp}
        className="w-full bg-blue-500 text-white font-bold py-2 px-4 my-5 rounded hover:bg-blue-700"
      >
        Register
      </button>{" "}
      <Link href="/" className="text-blue-600 underline">
        Back to home
      </Link>
    </div>
  );
};

export default SignUpForm;
