"use client";

import { useEffect, useState } from "react";
import PreviousNextBtn from "../ui/PreviousNextBtn";
const timeZones = Intl.supportedValuesOf("timeZone");
import GoogleCalendarIcon from "@/assets/images/creator/google-calendar.svg";
import { useDispatch, useSelector } from "react-redux";
import { scheduleAuction } from "@/redux/slices/auctionSlice";
import { RootState } from "@/redux/store";

type Reminder = {
  [key: string]: string | number;
};
interface ScheduleAuctionSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const formatDate = (dateString: string | undefined) => {
  if (!dateString) return "";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    console.error("Invalid date string passed to formatDate:", dateString);
    return "";
  }

  return date.toISOString().split("T")[0]; // Format as 'YYYY-MM-DD'
};

const formatTime = (timeString: string | undefined) => {
  if (!timeString || !timeString.includes(" ")) return "";
  const [time, meridian] = timeString.split(" ");
  if (!time || !meridian) return "";

  const [hours, minutes] = time.split(":").map(Number);
  if (isNaN(hours) || isNaN(minutes)) return "";

  const adjustedHours =
    meridian.toUpperCase() === "PM" && hours < 12
      ? hours + 12
      : meridian.toUpperCase() === "AM" && hours === 12
      ? 0
      : hours;

  const formattedHours = adjustedHours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${formattedHours}:${formattedMinutes}`;
};

const getLocalTimezone = () => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return timezone;
};

const getTimezoneAbbreviation = (timezone: string) => {
  const timezoneMap: { [key: string]: string } = {
    "America/Los_Angeles": "PST",
    "America/New_York": "EST",
    "America/Chicago": "CST",
    "America/Denver": "MST",
  };

  return timezoneMap[timezone] || "";
};

const ScheduleAuctionSection: React.FC<ScheduleAuctionSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const dispatch = useDispatch();

  const initStartDate = useSelector<RootState>(
    (state) => state.auction.startDate
  ) as string;

  const initStartTime = useSelector<RootState>(
    (state) => state.auction.startTime
  ) as string;

  const initTimeZone = useSelector<RootState>(
    (state) => state.auction.timeZone
  );

  const initLiveDuration = useSelector<RootState>(
    (state) => state.auction.liveDuration
  ) as number;

  const initBiddingDurationValue = useSelector<RootState>(
    (state) => state.auction.biddingDuration?.value
  );

  const initBiddingDurationUnit = useSelector<RootState>(
    (state) => state.auction.biddingDuration?.unit
  );

  const initReminders = useSelector<RootState>(
    (state) => state.auction.reminders
  ) as Reminder[];

  const [startDate, setStartDate] = useState(formatDate(initStartDate) || "");
  const [localStartDate, setLocalStartDate] = useState(
    formatDate(initStartDate) || ""
  );

  const [formattedStartDate, setFormattedStartDate] = useState("");
  const [localStartTime, setLocalStartTime] = useState(
    formatTime(initStartTime) || ""
  );

  const [startTime, setStartTime] = useState(formatTime(initStartTime) || "");
  const [formattedStartTime, setFormattedStartTime] = useState("");

  const [timeZone, setTimeZone] = useState<string>(() => {
    const localTimezone = getLocalTimezone();
    return localTimezone;
  });
  const [timezoneAbbreviation, setTimezoneAbbreviation] = useState(() => {
    const localTimezone = getLocalTimezone();
    return getTimezoneAbbreviation(localTimezone);
  });

  const [liveDuration, setLiveDuration] = useState(initLiveDuration || 10);
  const [biddingDuration, setBiddingDuration] = useState({
    value:
      typeof initBiddingDurationValue === "number"
        ? initBiddingDurationValue
        : 30,
    unit:
      typeof initBiddingDurationUnit === "string"
        ? initBiddingDurationUnit
        : "minutes",
  });

  const [startImmediately, setStartImmediately] = useState(false);
  const [reminders, setReminders] = useState<Reminder[]>(
    initReminders || [{ time: 10, unit: "minutes" }]
  );

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value;
    setStartDate(selectedDate);

    if (selectedDate) {
      const formattedDate = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(selectedDate + "T01:00"));

      setFormattedStartDate(formattedDate);
    }
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedTime = e.target.value;
    setStartTime(selectedTime);

    if (selectedTime) {
      const [hours, minutes] = selectedTime.split(":").map(Number);

      const date = new Date();

      date.setHours(hours, minutes);

      const formattedTime = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      }).format(date);
      setFormattedStartTime(formattedTime);
    }
  };

  const handleAddReminder = () => {
    setReminders([...reminders, { time: 10, unit: "minutes" }]);
  };

  const handleRemoveReminder = (index: number) => {
    setReminders(reminders.filter((_, i) => i !== index));
  };

  const handleReminderChange = (
    index: number,
    field: keyof Reminder,
    value: string | number
  ) => {
    const updatedReminders = reminders.map((reminder, i) =>
      i === index ? { ...reminder, [field]: value } : reminder
    );

    setReminders(updatedReminders);
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleStartImmediately = () => {
    setStartImmediately(!startImmediately);
  };

  useEffect(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 5); // add start time to 5 min

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    const localDate = `${year}-${month}-${day}`;
    setLocalStartDate(localDate);

    const defaultFormattedTime = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(now);

    setLocalStartTime(defaultFormattedTime);
    const localTimezone = getLocalTimezone();
    const timezoneAbbreviation = getTimezoneAbbreviation(localTimezone);
    setTimezoneAbbreviation(timezoneAbbreviation);

    const scheduleData = {
      startImmediately,
      startDate: startImmediately ? localDate : startDate,
      formattedStartDate: startImmediately ? localDate : formattedStartDate,
      formattedStartTime: startImmediately
        ? defaultFormattedTime
        : formattedStartTime,
      timeZone: startImmediately ? timezoneAbbreviation : timeZone,
      liveDuration,
      biddingDuration,
      reminders,
    };

    dispatch(scheduleAuction(scheduleData));
  }, [
    startImmediately,
    startDate,
    startTime,
    timeZone,
    liveDuration,
    biddingDuration,
    reminders,
    dispatch,
  ]);

  const handleClickNextBtn = () => {
    dispatch(
      scheduleAuction({
        startImmediately,
        formattedStartDate: startImmediately ? localStartDate : startDate,
        formattedStartTime: startImmediately
          ? localStartTime
          : formattedStartTime,
        timeZone: startImmediately ? timezoneAbbreviation : timeZone,
        liveDuration,
        biddingDuration: biddingDuration.value ? biddingDuration : undefined,
        reminders,
      })
    );

    handleNextBtn();
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
        <p className="text-page-title text-center mb-4 md:mb-6">
          Schedule Auction
        </p>

        <div className="flex flex-col w-full xl:w-[1140px] h-auto border rounded-xl sm:rounded-2xl px-4 sm:px-12 py-6 sm:py-20 border-[#cbd0d7]">
          <form action="" className="flex flex-col gap-3">
            <div className="flex flex-col md:flex-row gap-5">
              {/* Start Date */}
              <div className="flex items-center gap-3">
                <label htmlFor="startDate" className="text-20 w-[105px]">
                  Start Date:
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={startDate}
                  min={localStartDate}
                  disabled={startImmediately}
                  onChange={handleDateChange}
                  className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 w-[191px] sm:w-[160px]"
                />
              </div>

              <div className="flex flex-col md:flex-row gap-3">
                {/* State Time */}
                <div className="flex items-center gap-3">
                  <label htmlFor="stateDate" className="text-20 w-[105px]">
                    Start Time:
                  </label>
                  <input
                    type="time"
                    id="startTime"
                    name="startTime"
                    value={startTime}
                    disabled={startImmediately}
                    onChange={handleTimeChange}
                    className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 w-[191px] sm:w-[160px]"
                  />
                </div>

                {/* Time Zone */}
                <div className="flex items-center gap-3">
                  <label htmlFor="stateDate" className="text-20 w-[105px]">
                    Time Zone:
                  </label>
                  <select
                    name="timeZone"
                    id="timeZone"
                    disabled={startImmediately}
                    value={timeZone}
                    onChange={(e) => setTimeZone(e.target.value)}
                    className="w-[193px] px-3 py-2 border rounded-md border-[#01010133] outline-orange-300"
                  >
                    {timeZones.map((zone) => (
                      <option value={zone} key={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Start immediately */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="startImmediately"
                  checked={startImmediately}
                  onChange={() => handleStartImmediately()}
                  className="w-4 h-4"
                />
                <label htmlFor="liveDuration" className="text-20">
                  Start immediately upon completion of this Create Auction
                  process
                </label>
              </div>

              <div className="flex flex-col gap-2 sm:ml-5">
                <div className="flex items-center gap-3">
                  <label htmlFor="liveDuration" className="text-20 w-[145px] sm:w-[160px]">
                    Live Duration:{" "}
                  </label>
                  <input
                    type="number"
                    id="liveDuration"
                    name="liveDuration"
                    value={liveDuration}
                    onChange={(e) => setLiveDuration(Number(e.target.value))}
                    min={1}
                    max={30}
                    className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 shadow-sm w-[80px]"
                  />
                  <p className="text-16">Minutes</p>
                </div>

                <div className="flex items-center gap-3">
                  <label htmlFor="liveDuration" className="text-20 w-[160px]">
                    Bidding Duration:{" "}
                  </label>
                  <input
                    type="number"
                    id="liveDuration"
                    name="liveDuration"
                    min={1}
                    value={biddingDuration.value}
                    onChange={(e) =>
                      setBiddingDuration((prev) => ({
                        ...prev,
                        value: Number(e.target.value),
                      }))
                    }
                    className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 shadow-sm w-[80px]"
                  />
                  <select
                    id="biddingUnit"
                    name="biddingUnit"
                    value={biddingDuration.unit}
                    onChange={(e) =>
                      setBiddingDuration((prev) => ({
                        ...prev,
                        unit: e.target.value,
                      }))
                    }
                    className="w-[120px] px-3 py-2 border rounded-md border-[#01010133] outline-orange-300"
                  >
                    <option value="minutes">Minutes</option>
                    <option value="hours">Hours</option>
                    <option value="days">Days</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Reminders */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <p className="text-20 w-[160px]">Reminders:</p>
                <button
                  type="button"
                  onClick={handleAddReminder}
                  className="text-blue-500 underline"
                >
                  Add Reminder
                </button>
              </div>
              {reminders.map((reminder, index) => (
                <div key={index} className="flex items-center gap-3 ml-5">
                  <input
                    type="number"
                    value={reminder.time}
                    onChange={(e) =>
                      handleReminderChange(
                        index,
                        "time",
                        Number(e.target.value)
                      )
                    }
                    min={1}
                    className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 shadow-sm w-[80px]"
                  />
                  <select
                    value={reminder.unit}
                    onChange={(e) =>
                      handleReminderChange(index, "unit", e.target.value)
                    }
                    className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 shadow-sm w-[100px]"
                  >
                    <option value="minutes">Minutes</option>
                    <option value="hours">Hours</option>
                    <option value="hours">Days</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleRemoveReminder(index)}
                    className="text-red-500"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Add Calendar */}
            <div className="flex gap-3 my-3">
              <p className="text-20">Add to</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Google Calendar */}
                <a
                  href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Your+Event+Title&dates=20240101T100000Z/20240101T110000Z&details=Event+details+go+here"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-500"
                >
                  <img
                    src="/creator/google-calendar.svg"
                    alt="Google Calendar"
                    className="w-5 h-5"
                  />
                  Google Calendar
                </a>

                {/* Outlook Calendar */}
                <a
                  href="/path/to/event.ics"
                  download="event.ics"
                  className="flex items-center gap-2 text-blue-500"
                >
                  <img
                    src="/creator/outlook-calendar.svg"
                    alt="Outlook Calendar"
                    className="w-5 h-5"
                  />
                  Outlook Calendar (.ics)
                </a>

                {/* Yahoo Calendar */}
                <a
                  href="https://calendar.yahoo.com/?v=60&title=Your+Event+Title&st=20240101T100000Z&et=20240101T110000Z&desc=Event+details+go+here"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-purple-500"
                >
                  <img
                    src="/creator/yahoo-calendar.svg"
                    alt="Yahoo Calendar"
                    className="w-5 h-5"
                  />
                  Yahoo Calendar
                </a>
              </div>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-3">
              <p className="text-20">Options</p>
              <div className="flex items-center gap-2">
                <div className="flex flex-col gap-3 ml-5">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      {`Extend bidding – if a bid is placed within 1 minute of
                      closing, add 1 minute to the auction`}
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      Schedule recurring auctions for the same assets (e.g,
                      weekly, monthly).
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      Choose whether the auction is private
                      (invite-only/exclusive) or public
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      Extend bidding – if a bid is placed within 1 minute of
                      closing, add 1 minute to the auction
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      Set up email or app notifications for participants
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      Allow bidders to preview the auction items before the
                      start
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* End Message */}
            <div className="flex flex-col gap-3">
              <p className="text-20">
                End message: Thank you for participating in my auction
              </p>
              <div className="flex items-center gap-2">
                <div className="flex flex-col gap-3 ml-5">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      See my upcoming auctions. + Link
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16">
                      Join my Discord after auction
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
      />
    </>
  );
};

export default ScheduleAuctionSection;
