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
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      name,
      email,
      idToken,
      verifierId,
      profileImage,
      walletAddress,
    });

    console.log(response);
    return {
      user: response.data.user,
      role: response.data.role,
      isLoggedIn: response.data.isLoggedIn,
      isExistingUser: response.data.isExistingUser,
    };
  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to login or register");
  }
};
