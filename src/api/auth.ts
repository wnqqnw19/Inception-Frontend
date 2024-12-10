import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:5000/api";

interface LoginOrRegisterParams {
  name: string;
  email: string;
  idToken: string;
  profileImage: string;
  verifierId: string;
  walletAddress: string;
}
export const loginOrRegister = async ({
  name,
  email,
  idToken,
  profileImage,
  verifierId,
  walletAddress,
}: LoginOrRegisterParams) => {
  console.log("Login Or Register")
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      name,
      email,
      idToken,
      verifierId,
      profileImage,
      walletAddress,
    });

    return {
      isExistingUser: response.data.isExistingUser,
      user: response.data.user,
      role: response.data.role
    };

  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to login or register");
  }
};
