"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

const API_BASE_URL = "http://127.0.0.1:5000/api";

type FormData = {
  age: number | "";
  location: string;
  profession: string;
  talent: string;
  auctionItem: string;
};

interface LiveAuctionListItemSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const LiveAuctionListItemSection: React.FC<LiveAuctionListItemSectionProps> = ({
  handlePrevBtn,
}) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    age: "",
    location: "",
    profession: "",
    talent: "",
    auctionItem: "",
  });

  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "age" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleSubmit = async (): Promise<boolean> => {
    try {
      setLoading(true);
      console.log(formData);
      const response = await fetch(`${API_BASE_URL}/auction/list-items`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log(response);
        return true;
      } else {
        console.error("Failed to submit form data.");
        return false;
      }
    } catch (error) {
      console.error("Error submitting form data:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleClickFinishBtn = async () => {
    if (await handleSubmit()) {
      router.push("/auction/creator");
    }
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto"
      >
        <div className="flex flex-col gap-2 items-center mb-6 md:mb-10">
          <p className="text-page-title text-center">
            Inception Live Auction List Item
          </p>
          <p className="text-16 max-w-[570px] text-center">
            Hype your auction for the public to see on our homepage live feed.
            Answer some or all of these questions: (OPTIONAL)
          </p>
        </div>
        <div className="page-border-box">
          <div className="flex flex-col gap-1">
            <label htmlFor="age" className="text-20">
              How old are you?
            </label>
            <input
              type="text"
              name="age"
              id="age"
              value={formData.age === "" ? "" : formData.age}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="location" className="text-20">
              Where are you from?
            </label>
            <input
              type="text"
              name="location"
              id="location"
              value={formData.location}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="profession" className="text-20">
              What is your profession?
            </label>
            <input
              type="text"
              name="profession"
              id="profession"
              value={formData.profession}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="talent" className="text-20">
              What's your unique talent?
            </label>
            <input
              type="text"
              name="talent"
              id="talent"
              value={formData.talent}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="auctionItem" className="text-20">
              What are you auctioning?
            </label>
            <input
              type="text"
              name="auctionItem"
              id="auctionItem"
              value={formData.auctionItem}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
        </div>
      </form>
      <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
        <div className="flex justify-center lg:justify-end items-end gap-6 my-[40px] sm:my-[45px]">
          <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[100px] sm:w-[182px] h-[36px] sm:h-[56px] rounded-full">
            <button
              className="previous-button"
              onClick={handleClickPreviousBtn}
            >
              <Image
                src="/creator/prev-arrow.svg"
                alt="Previous Icon"
                width={24}
                height={24}
                className="w-5 sm:w-6"
              />
              <span className="gradient-text">Previous</span>{" "}
            </button>
          </div>
          <button className="next-button" onClick={handleClickFinishBtn}>
            {loading ? (
              <div
                className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] text-primary motion-reduce:animate-[spin_1.5s_linear_infinite]"
                role="status"
              >
                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                  Loading...
                </span>
              </div>
            ) : (
              "Finish"
            )}
            <Image
              src="/creator/next-arrow.svg"
              alt="Previous Icon"
              width={24}
              height={24}
              className="w-5 sm:w-6"
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default LiveAuctionListItemSection;
