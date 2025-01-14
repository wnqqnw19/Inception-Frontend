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

export const createRoomName = async () => {
  const response = await axios.get("/livestream/createRoomName");
  return response.data.roomName;
};
