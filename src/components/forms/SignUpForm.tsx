"use client";

import { useEffect, useState } from "react";
import countries from "@/data/countries";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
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
        console.error("Error:", errorData);
        alert("Failed to sign up. Please try again.");
        return false;
      }
      return true;
    } catch (error) {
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
          {/* Name Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <InputField
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              error={errors.firstName}
              required
            />
            <InputField
              label="Middle Name"
              name="middleName"
              value={formData.middleName}
              onChange={handleChange}
              placeholder="Middle Name"
            />
            <InputField
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              error={errors.lastName}
              required
            />
          </div>

          {/* Birth Date and Gender */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SelectField
                label="Month"
                name="birthDate.month"
                value={formData.birthDate.month}
                onChange={handleChange}
                options={months}
                error={errors.month}
                required
              />
              <SelectField
                label="Day"
                name="birthDate.day"
                value={formData.birthDate.day}
                onChange={handleChange}
                options={days}
                error={errors.day}
                required
              />
              <SelectField
                label="Year"
                name="birthDate.year"
                value={formData.birthDate.year}
                onChange={handleChange}
                options={years}
                error={errors.year}
                required
              />
            </div>
            <SelectField
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              options={genderOptions}
              error={errors.gender}
              required
            />
          </div>

          {/* Address Section */}
          <div className="flex flex-col gap-1 mb-4">
            <InputField
              label="Street Address"
              name="address.street"
              value={formData.address.street}
              onChange={handleChange}
              placeholder="Street Address"
              error={errors.street}
              required
            />
            <InputField
              label="Street Address Line 2"
              name="address.street2"
              value={formData.address.street2}
              onChange={handleChange}
              placeholder="Street Address Line 2"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InputField
                label="City"
                name="address.city"
                value={formData.address.city}
                onChange={handleChange}
                placeholder="City"
                error={errors.city}
              />
              <InputField
                label="State"
                name="address.state"
                value={formData.address.state}
                onChange={handleChange}
                placeholder="State"
                error={errors.state}
              />
              <InputField
                label="Postal / Zip Code"
                name="address.zip"
                value={formData.address.zip}
                onChange={handleChange}
                placeholder="Postal / Zip Code"
                error={errors.zip}
              />
            </div>
            <SelectField
              label="Country"
              name="address.country"
              value={formData.address.country}
              onChange={handleChange}
              options={countries.map((country) => ({
                value: country.toLowerCase().replace(/\s+/g, "-"),
                label: country,
              }))}
              error={errors.country}
              required
            />
          </div>

          {/* Email and Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <InputField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              error={errors.email}
              type="email"
              required
            />
            <InputField
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              error={errors.phone}
              required
            />
          </div>

          {/* Role Selection */}
          <SelectField
            label="Select Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            options={roleOptions}
            error={errors.role}
            required
          />

          {/* Socials */}
          <div className="flex flex-col gap-3 mt-5">
            <h3 className="text-sm font-medium text-gray-700">
              Socials (Optional)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {[
                "twitter",
                "tiktok",
                "instagram",
                "facebook",
                "linkedin",
                "youtube",
                "snapchat",
              ].map((social) => (
                <InputField
                  key={social}
                  label={social.charAt(0).toUpperCase() + social.slice(1)}
                  name={`socials.${social}`}
                  value={formData.socials[social]}
                  onChange={handleChange}
                  placeholder={social.charAt(0).toUpperCase() + social.slice(1)}
                />
              ))}
            </div>
          </div>

          {/* Passwords */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <InputField
              label="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              error={errors.password}
              type="password"
              required
            />
            <InputField
              label="Confirm Password"
              name="passwordConfirm"
              value={formData.passwordConfirm}
              onChange={handleChange}
              placeholder="Confirm Password"
              error={errors.passwordConfirm}
              type="password"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-500 text-white py-2 px-4 rounded-md shadow hover:bg-indigo-600"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
