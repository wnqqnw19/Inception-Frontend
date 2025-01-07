// import { create } from "ipfs-http-client";

// const projectId = "b9371c170cce6dee921e"; // API Key    Inceptestkey  fuchsia-necessary-ox-906.mypinata.cloud
// const projectSecret =
//   "b3bc02bb3b96cf801aa829c96f29c7a3b8c4ad08b45ad48f1eeaa9e6e27c1e4f";

// const auth =
//   "Basic" + Buffer.from(`${projectId}:${projectSecret}`).toString("base64");

// const ipfs = create({
//   host: "ipfs.infura.io",
//   port: 5001,
//   protocol: "https",
//   headers: {
//     authorization: auth,
//   },
// });

// export const UploadToIPFS = async (data: object) => {
//   try {
//     const stringifiedData = JSON.stringify(data);
//     const added = await ipfs.add(stringifiedData);

//     return added.path;
//   } catch (error) {
//     console.error("Error uploading to IPFS: ", error);
//     throw new Error("Failed to upload to IPFS");
//   }
// };
