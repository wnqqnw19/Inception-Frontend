import axios, { AxiosResponse } from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
interface LoginOrRegisterParams {
  name: string;
  email: string;
  idToken: string;
  profileImage: string;
  verifierId: string;
  walletAddress: string;
}

export const getUserStatus = async (
  walletAddress: string
): Promise<{ isExistingUser: boolean }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/getUserStatus`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "69420",
      },
      body: JSON.stringify({ walletAddress }),
    });

    if (!response.ok) {
      console.log(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get user status");
  }
};

export const loginOrRegister = async ({
  name,
  email,
  idToken,
  profileImage,
  verifierId,
  walletAddress,
}: LoginOrRegisterParams) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/auth/login`,
      {
        name,
        email,
        idToken,
        verifierId,
        profileImage,
        walletAddress,
      },
      { headers: { "ngrok-skip-browser-warning": "69420" } }
    );

    console.log(response);
    return {
      user: response.data.user,
      userId: response.data.userId,
      isLoggedIn: response.data.isLoggedIn,
      isExistingUser: response.data.isExistingUser,
    };
  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to login or register");
  }
};
