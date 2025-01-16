import axios from "@/api/axios";

export const fetchLiveKitToken = async (
  roomName: string,
  userName: string
): Promise<string> => {
  const response = await axios.post("/livestream/getToken", {
    roomName,
    userName,
  });

  console.log(response);
  return response.data;
};

export const createStream = async (
  walletAddr: string,
  roomToken: string,
  authToken: string,
  serverUrl: string,
  roomname: string
) => {
  try {
    const response = await axios.post(
      "/livestream/createStream",
      {
        walletAddr,
        roomToken,
        authToken,
        serverUrl,
        roomname,
      },
      { headers: { "ngrok-skip-browser-warning": "69420" } }
    );

    return response.data;
  } catch (error) {
    console.error("Error creating stream:", error);
    throw error;
  }
};

export const endStream = async () => {
  try {
    const response = await axios.get("/livestream/endStream", {
      headers: { "ngrok-skip-browser-warning": "69420" },
    });
    console.log(response);
    return response;
  } catch (error) {
    console.error("Error deleting stream", error);
    throw error;
  }
};

export const getStreamStatus = async () => {
  try {
    const response = await axios.get("/livestream/getStreamStatus", {
      headers: { "ngrok-skip-browser-warning": "69420" },
    });
    console.log(response.data);
    return response.data.stream;
  } catch (error) {
    console.error("Error fetching stream", error);
    throw error;
  }
};
