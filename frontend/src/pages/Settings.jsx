import { useState } from "react";

import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";

function Settings() {

  const [settings, setSettings] =
    useState({
      gymName: "Power Fitness Gym",
      ownerName: "Vinay Verma",
      email: "admin@gym.com",
      phone: "+91 9876543210",
      address: "Bhopal, Madhya Pradesh",
      darkMode: false,
    });

  // Handle Input Change
  const handleChange = (e) => {

    const { name, value, type, checked } =
      e.target;

    setSettings({
      ...settings,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    });
  };

  // Save Settings
  const handleSubmit = (e) => {

    e.preventDefault();

    toast.success(
      "Settings Saved Successfully ✅"
    );
  };

  return (
    <DashboardLayout>

      <div>

        {/* Header */}
        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            Settings
          </h1>

          <p className="text-gray-500 mt-2">
            Manage gym profile and application settings
          </p>

        </div>

        {/* Settings Form */}
        <div className="bg-white p-8 rounded-2xl shadow-md max-w-4xl">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Gym Name */}
            <div>

              <label className="block mb-2 font-medium">
                Gym Name
              </label>

              <input
                type="text"
                name="gymName"
                value={settings.gymName}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
              />

            </div>

            {/* Owner Name */}
            <div>

              <label className="block mb-2 font-medium">
                Owner Name
              </label>

              <input
                type="text"
                name="ownerName"
                value={settings.ownerName}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
              />

            </div>

            {/* Email */}
            <div>

              <label className="block mb-2 font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
              />

            </div>

            {/* Phone */}
            <div>

              <label className="block mb-2 font-medium">
                Phone Number
              </label>

              <input
                type="text"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
              />

            </div>

            {/* Address */}
            <div>

              <label className="block mb-2 font-medium">
                Gym Address
              </label>

              <textarea
                name="address"
                rows="4"
                value={settings.address}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
              ></textarea>

            </div>

            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between bg-gray-100 p-4 rounded-xl">

              <div>

                <h2 className="font-semibold">
                  Dark Mode
                </h2>

                <p className="text-sm text-gray-500">
                  Enable dark theme for dashboard
                </p>

              </div>

              <label className="relative inline-flex items-center cursor-pointer">

                <input
                  type="checkbox"
                  name="darkMode"
                  checked={settings.darkMode}
                  onChange={handleChange}
                  className="sr-only peer"
                />

                <div className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-[#22c55e] transition-all"></div>

                <div className="absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-all peer-checked:translate-x-7"></div>

              </label>

            </div>

            {/* Save Button */}
            <div className="pt-4">

              <button
                type="submit"
                className="bg-[#22c55e] px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Save Settings
              </button>

            </div>

          </form>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Settings;