const timeZones = Intl.supportedValuesOf("timeZone");

const SchedulePage = () => {
  return (
    <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-fit mx-auto mt-[160px] mb-[100px] relative z-40">
      <p className="text-36 mb-6 md:mb-10 text-black text-center">
        Schedule Auction
      </p>
      <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-12 py-6 sm:py-20 border-[#cbd0d7] mb-4">
        <form action="" className="flex flex-col gap-3">
          <div className="flex gap-5">
            {/* Start Date */}
            <div className="flex items-center gap-3">
              <label htmlFor="startDate" className="text-20 w-[105px]">
                Start Date:
              </label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 w-[160px]"
              />
            </div>
            {/* State Time */}
            <div className="flex items-center gap-3">
              <label htmlFor="stateDate" className="text-20 w-[105px]">
                Start Time:
              </label>
              <input
                type="time"
                id="startTime"
                name="startTime"
                className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 w-[160px]"
              />
            </div>

            {/* Time Zone */}
            <div className="flex items-center">
              <label htmlFor="stateDate" className="text-20 w-[105px]">
                Time Zone:
              </label>
              <select
                name="timeZone"
                id="timeZone"
                className="w-[200px] px-3 py-2 border rounded-md border-[#01010133] outline-orange-300"
              >
                {timeZones.map((zone) => (
                  <option value={zone} key={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                // checked={isChecked}
                // onChange={onCheck}
                className="w-4 h-4"
              />
              <label htmlFor="liveDuration" className="text-20">
                Can also immediately start after create auction complete
              </label>
            </div>

            <div className="flex flex-col gap-2 ml-5">
              <div className="flex items-center gap-3">
                <label htmlFor="liveDuration" className="text-20 w-[160px]">
                  Live Duration:{" "}
                </label>
                <input
                  type="number"
                  id="liveDuration"
                  name="liveDuration"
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
                  className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 shadow-sm w-[80px]"
                />
                <select
                  id="biddingUnit"
                  name="biddingUnit"
                  className="w-[120px] px-3 py-2 border rounded-md border-[#01010133] outline-orange-300"
                >
                  <option value="minutes">Minutes</option>
                  <option value="hours">Hours</option>
                  <option value="days">Days</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-20">Reminder(s)</p>
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <div className="flex items-center gap-3 ml-5">
                  {" "}
                  {/* <p className="text-16">Add reminder - </p> */}
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <label htmlFor="liveDuration" className="text-16 w-[120px]">
                      Add reminder
                    </label>
                    <input
                      type="number"
                      id="liveDuration"
                      name="liveDuration"
                      min={1}
                      max={60}
                      className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 shadow-sm w-[80px]"
                    />
                    <select
                      id="biddingUnit"
                      name="biddingUnit"
                      className="w-[120px] px-3 py-2 border rounded-md border-[#01010133] outline-orange-300"
                    >
                      <option value="minutes">Minutes</option>
                      <option value="hours">Hours</option>
                      <option value="days">Days</option>
                    </select>
                  </div>
                </div>
              </div>
              <p className="text-16">before auction</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button className="w-[200px] h-[60px] border border-gray-500 rounded-md">
              Add Calendar
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-20">Options</p>
            <div className="flex items-center gap-2">
              <div className="flex flex-col gap-3 ml-5">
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
                    Allow bidders to preview the auction items before the start
                  </label>
                </div>
              </div>
            </div>
          </div>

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
  );
};

export default SchedulePage;
