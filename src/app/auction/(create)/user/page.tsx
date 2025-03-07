"use client";
import { useEffect, useState } from "react";
import countries from "@/data/countries";
import { useRouter } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { setUserStatus } from "@/redux/slices/authSlice";

import { ClipLoader, FadeLoader } from "react-spinners";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
interface FormData {
  firstName: string;
  middleName?: string;
  lastName: string;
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
  // socials: {
  //   twitter: string;
  //   tiktok: string;
  //   instagram: string;
  //   facebook: string;
  //   youtube: string;
  //   linkedin: string;
  //   snapchat: string;
  // };
}

const UserPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const isExistingUser = useSelector(
    (state: RootState) => state.auth.userStatus?.isExistingUser
  );

  const role = useSelector(
    (state: RootState) => state.auth.userStatus?.role
  ) as string;

  const loading = useSelector((state: RootState) => state.auth.loading);

  useEffect(() => {
    localStorage.setItem("role", role);
    if (isExistingUser) {
      if (role === "Creator") {
        router.push("/auction/create");
      } else if (role === "Buyer") {
        router.push("/auction/bidder");
      }
    }
  }, [isExistingUser, role]);

  const [userRole, setUserRole] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    middleName: "",
    lastName: "",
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
    role: "Creator",
    // socials: {
    //   twitter: "",
    //   tiktok: "",
    //   instagram: "",
    //   facebook: "",
    //   youtube: "",
    //   linkedin: "",
    //   snapchat: "",
    // },
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.firstName) newErrors.firstName = "First name is required.";
    if (!formData.lastName) newErrors.lastName = "Last name is required.";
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
    else if (
      !/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/.test(
        formData.phone
      )
    )
      newErrors.phone = "Invalid phone format";
    if (!formData.role) newErrors.role = "Role is required.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name.includes("address.")) {
      const [_, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [field]: value },
      }));
    }
    //  else if (name.includes("socials.")) {
    //   const [_, field] = name.split(".");
    //   setFormData((prev) => ({
    //     ...prev,
    //     socials: { ...prev.socials, [field]: value },
    //   }));
    // }
    else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (): Promise<boolean> => {
    if (!validateForm()) return false;

    try {
      const walletAddress = localStorage.getItem("walletAddress");

      const response = await axios.post(
        `${API_BASE_URL}/auth/userInfo`,
        {
          formData,
          walletAddress,
        },
        { headers: { "ngrok-skip-browser-warning": "69420" } }
      );

      const role: string = response.data.result.role;

      dispatch(
        setUserStatus({
          isExistingUser: false,
          role: role,
        })
      );

      if (!(response.data.message === "Success")) {
        toast.error(response.data.error);
        return false;
      }
      setUserRole(role);

      return true;
    } catch (error: any) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
      return false;
    }
  };
  useEffect(() => {
    if (isSuccess) {
      toast.success("Registered successfully thank you!");
      if (userRole === "Creator") {
        router.push("/auction/create");
        setIsLoading(false);
      }
      if (userRole === "Buyer") {
        router.push("/auction/bidder");
        setIsLoading(false);
      }
    }
  }, [isSuccess]);

  const handleClickNextBtn = async () => {
    setIsLoading(true);
    const isSuccess = await handleSubmit();
    setIsSuccess(isSuccess);
  };

  return (
    <>
      {loading ? (
        <div className="w-full h-[80vh] flex justify-center items-center">
          <FadeLoader height={10} width={3} radius={1} color="#36d7b7" />
        </div>
      ) : (
        <div className="container mx-auto mt-[70px] sm:mt-[100px] z-30 relative">
          <ToastContainer
            autoClose={2000}
            closeOnClick
            hideProgressBar={true}
            draggable
          />
          <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
            <div className="flex flex-col items-end gap-5 py-[50px] w-full sm:w-[610px] lg:w-[808px] mx-auto">
              {/* <p className="text-36 mb-10 text-black text-center"></p> */}

              <div className="h-fit border-[1px] rounded-2xl px-3 sm:px-16 py-10 sm:py-14 border-[#cbd0d7] mb-4">
                <form onSubmit={handleSubmit} className="">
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
                            errors.firstName
                              ? "border-red-500"
                              : "border-gray-300"
                          } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                          placeholder="First Name"
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.firstName}
                          </p>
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
                            errors.lastName
                              ? "border-red-500"
                              : "border-gray-300"
                          } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                          placeholder="First Name"
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.lastName}
                          </p>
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
                              errors.street
                                ? "border-red-500"
                                : "border-gray-300"
                            } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                            placeholder="Street Address"
                          />
                          {errors.street && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.street}
                            </p>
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
                            <p className="text-red-500 text-sm mt-1">
                              {errors.city}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col gap-1">
                          <input
                            type="text"
                            name="address.state"
                            value={formData.address.state}
                            onChange={handleChange}
                            className={`mt-1 block w-full border ${
                              errors.state
                                ? "border-red-500"
                                : "border-gray-300"
                            } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
                            placeholder="State"
                          />
                          {errors.state && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.state}
                            </p>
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
                            <p className="text-red-500 text-sm mt-1">
                              {errors.zip}
                            </p>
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
                            errors.country
                              ? "border-red-500"
                              : "border-gray-300"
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
                          <p className="text-red-500 text-sm mt-1">
                            {errors.country}
                          </p>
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
                          <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                          </p>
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
                          <p className="text-red-500 text-sm mt-1">
                            {errors.phone}
                          </p>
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
                        <p className="text-red-500 text-sm mt-1">
                          {errors.role}
                        </p>
                      )}
                    </div>
                    {/* Social */}
                    {/* <div className="flex flex-col gap-3 mt-5">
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
                </div> */}
                  </div>
                  {/* Sign Up Button */}
                </form>
              </div>
              <button className="next-button" onClick={handleClickNextBtn}>
                {isLoading ? (
                  <ClipLoader color="white" size={25} loading={true} />
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserPage;
