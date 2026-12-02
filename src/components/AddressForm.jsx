
export default function AddressForm() {
  return (
    <div className="w-1/2 mx-auto rounded-lg border border-gray-200 bg-white p-6">

      <h2 className="mb-8 text-xl font-semibold text-[#003b5c]">
        Add New Address
      </h2>

      <form className="space-y-6">

        {/* ADDRESS TYPE */}
        <div>
          <label className="mb-3 block text-lg font-medium text-[#003b5c]">
            Address Type
          </label>

          <div className="flex gap-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-5 py-3">
              <input
                type="radio"
                name="addressType"
                value="Home"
                className="accent-[#003b5c]"
              />
              <span className="text-sm text-gray-700">Home</span>
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-5 py-3">
              <input
                type="radio"
                name="addressType"
                value="Office"
                className="accent-[#003b5c]"
              />
              <span className="text-sm text-gray-700">Office</span>
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-5 py-3">
              <input
                type="radio"
                name="addressType"
                value="Other"
                className="accent-[#003b5c]"
              />
              <span className="text-sm text-gray-700">Other</span>
            </label>
          </div>
        </div>

        {/* FULL NAME */}
        <div>
          <label className="mb-3 block text-lg font-medium text-[#003b5c]">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter full name"
            className="w-full rounded-lg border border-gray-300 px-5 py-4 text-base outline-none placeholder:text-gray-400 focus:border-[#003b5c]"
          />
        </div>

        {/* ADDRESS */}
        <div>
          <label className="mb-3 block text-lg font-medium text-[#003b5c]">
            Address
          </label>

          <input
            type="text"
            placeholder="House number, street name..."
            className="w-full rounded-lg border border-gray-300 px-5 py-4 text-base outline-none placeholder:text-gray-400 focus:border-[#003b5c]"
          />
        </div>

        {/* CITY + STATE */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <div>
            <label className="mb-3 block text-lg font-medium text-[#003b5c]">
              City
            </label>

            <input
              type="text"
              placeholder="Enter city"
              className="w-full rounded-lg border border-gray-300 px-5 py-4 text-base outline-none placeholder:text-gray-400 focus:border-[#003b5c]"
            />
          </div>

          <div>
            <label className="mb-3 block text-lg font-medium text-[#003b5c]">
              State
            </label>

            <input
              type="text"
              placeholder="Enter state"
              className="w-full rounded-lg border border-gray-300 px-5 py-4 text-base outline-none placeholder:text-gray-400 focus:border-[#003b5c]"
            />
          </div>

        </div>

        {/* PINCODE + PHONE */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <div>
            <label className="mb-3 block text-lg font-medium text-[#003b5c]">
              Pincode
            </label>

            <input
              type="text"
              placeholder="302017"
              maxLength={6}
              className="w-full rounded-lg border border-gray-300 px-5 py-4 text-base outline-none placeholder:text-gray-400 focus:border-[#003b5c]"
            />
          </div>

          <div>
            <label className="mb-3 block text-lg font-medium text-[#003b5c]">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="9876543210"
              className="w-full rounded-lg border border-gray-300 px-5 py-4 text-base outline-none placeholder:text-gray-400 focus:border-[#003b5c]"
            />
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 pt-2">

          <button
            type="button"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-[#003b5c] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#002b43]"
          >
            Save Address
          </button>

        </div>

      </form>
    </div>
  )
}
