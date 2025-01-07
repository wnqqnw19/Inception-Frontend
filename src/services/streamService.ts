import axios from "@/api/axios";

export const fetchLiveKitToken = async (
  roomName: string,
  userName: string
): Promise<string> => {
  console.log("roomName:", roomName);
  console.log("userName:", userName);
  
  const response = await axios.post("/livestream/getToken", {
    roomName,
    userName,
  });

  console.log(response)
  return response.data;
};
