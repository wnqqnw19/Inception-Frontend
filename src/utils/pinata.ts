import axios from "axios";

const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY;
const PINATA_API_SECRET = process.env.NEXT_PUBLIC_PINATA_API_SECRET;

export const uploadToPinata = async (data: any, name?: string) => {
  const url = "https://api.pinata.cloud/pinning/pinJSONToIPFS";

  const dataWithMetadata = {
    pinataMetadata: {
      name: name || "file",
    },
    pinataContent: data,
  };

  console.log(dataWithMetadata);

  try {
    const response = await axios.post(url, dataWithMetadata, {
      headers: {
        "Content-Type": "application/json",
        pinata_api_key: PINATA_API_KEY!,
        pinata_secret_api_key: PINATA_API_SECRET!,
        "ngrok-skip-browser-warning": "69420",
      },
    });

    return response.data.IpfsHash;
  } catch (error) {
    console.error("Error uploading to Pinata:", error);
    throw new Error("Failed to upload to Pinata");
  }
};
