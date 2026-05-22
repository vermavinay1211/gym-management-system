import { useEffect, useState } from "react";

function AddPaymentModal({
  isOpen,
  onClose,
  addPayment,
  editPayment,
  isEditing,
  updatePayment,
}) {

  const [formData, setFormData] =
    useState({
      memberName: "",
      membershipPlan: "Monthly",
      amount: "",
      startDate: "",
      expiryDate: "",
      status: "Active",
    });

  // Edit Mode
  useEffect(() => {

    if (isOpen) {

      if (editPayment) {

        setFormData(editPayment);

      } else {

        setFormData({
          memberName: "",
          membershipPlan: "Monthly",
          amount: "",
          startDate: "",
          expiryDate: "",
          status: "Active",
        });
      }
    }

  }, [editPayment, isOpen]);

  // Handle Input Change
  const handleChange = (e) => {

    const { name, value } = e.target;

    let updatedData = {
      ...formData,
      [name]: value,
    };

    // Auto Expiry Date Logic
    if (
      name === "membershipPlan" ||
      name === "startDate"
    ) {

      const startDate =
        name === "startDate"
          ? value
          : formData.startDate;

      const membershipPlan =
        name === "membershipPlan"
          ? value
          : formData.membershipPlan;

      if (startDate) {

        const date =
          new Date(startDate);

        if (
          membershipPlan === "Monthly"
        ) {

          date.setDate(
            date.getDate() + 30
          );

        } else if (
          membershipPlan === "Quarterly"
        ) {

          date.setDate(
            date.getDate() + 90
          );

        } else if (
          membershipPlan === "Half-Yearly"
        ) {

          date.setDate(
            date.getDate() + 180
          );

        } else if (
          membershipPlan === "Annual"
        ) {

          date.setDate(
            date.getDate() + 365
          );
        }

        updatedData.expiryDate =
          date
            .toISOString()
            .split("T")[0];
      }
    }

    // Auto Status Logic
    if (updatedData.expiryDate) {

      const today = new Date();

      const expiry =
        new Date(
          updatedData.expiryDate
        );

      // Remove time comparison
      today.setHours(0, 0, 0, 0);
      expiry.setHours(0, 0, 0, 0);

      updatedData.status =
        expiry >= today
          ? "Active"
          : "Expired";
    }

    setFormData(updatedData);
  };

  // Submit Form
  const handleSubmit = (e) => {

    e.preventDefault();

    // Validation
    if (
      !formData.memberName ||
      !formData.amount ||
      !formData.startDate
    ) {

      alert(
        "All fields are required ❌"
      );

      return;
    }

    if (
      isNaN(
        formData.amount.replace(
          "₹",
          ""
        )
      )
    ) {

      alert(
        "Amount must be number ❌"
      );

      return;
    }

    const formattedData = {
      ...formData,
      amount: `₹${formData.amount.replace(
        "₹",
        ""
      )}`,
    };

    if (isEditing) {

      updatePayment(formattedData);

    } else {

      addPayment(formattedData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

      <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">

          {isEditing
            ? "Edit Payment"
            : "Add Payment"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          {/* Member Name */}
          <input
            type="text"
            name="memberName"
            placeholder="Member Name"
            value={formData.memberName}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          {/* Membership Plan */}
          <select
            name="membershipPlan"
            value={formData.membershipPlan}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          >

            <option value="Monthly">
              Monthly Plan
            </option>

            <option value="Quarterly">
              Quarterly Plan
            </option>

            <option value="Half-Yearly">
              Half-Yearly Plan
            </option>

            <option value="Annual">
              Annual Plan
            </option>

          </select>

          {/* Amount */}
          <input
            type="text"
            name="amount"
            placeholder="Amount"
            value={formData.amount.replace(
              "₹",
              ""
            )}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          {/* Start Date */}
          <div>

            <label className="block mb-2 font-medium">
              Start Date
            </label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
            />

          </div>

          {/* Expiry Date */}
          <div>

            <label className="block mb-2 font-medium">
              Expiry Date
            </label>

            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              readOnly
              className="w-full border border-gray-300 p-3 rounded-xl bg-gray-100 outline-none"
            />

          </div>

          {/* Membership Status */}
          <div>

            <label className="block mb-2 font-medium">
              Membership Status
            </label>

            <input
              type="text"
              value={formData.status}
              readOnly
              className={`w-full p-3 rounded-xl font-semibold outline-none
              
              ${
                formData.status ===
                "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            />

          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#22c55e] px-4 py-2 rounded-lg font-semibold"
            >
              {isEditing
                ? "Update Payment"
                : "Add Payment"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddPaymentModal;