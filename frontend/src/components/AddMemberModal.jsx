import { useEffect, useState } from "react";

function AddMemberModal({
  isOpen,
  onClose,
  addMember,
  editMember,
  isEditing,
  updateMember,
}) {

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    plan: "",
  });

  // Fill form during editing
  useEffect(() => {

    if (editMember) {

      setFormData({
        id: editMember.id,
        name: editMember.name,
        email: editMember.email || "",
        phone: editMember.phone || "",
        plan: editMember.plan,
      });

    }

  }, [editMember]);

  if (!isOpen) return null;

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {

    e.preventDefault();

    const memberData = {
      id: formData.id,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      plan: formData.plan,
      status: "Active",
      amount:
        formData.plan === "Monthly"
          ? "₹2000"
          : formData.plan === "Quarterly"
          ? "₹5000"
          : "₹15000",
    };

    if (isEditing) {

      updateMember(memberData);

    } else {

      addMember(memberData);
    }

    // Reset Form
    setFormData({
      id: "",
      name: "",
      email: "",
      phone: "",
      plan: "",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-125 rounded-2xl p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl font-bold">

            {isEditing
              ? "Edit Member"
              : "Add New Member"}

          </h1>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ×
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          >

            <option value="">
              Select Plan
            </option>

            <option value="Monthly">
              Monthly
            </option>

            <option value="Quarterly">
              Quarterly
            </option>

            <option value="Annual">
              Annual
            </option>

          </select>

          <button
            type="submit"
            className="w-full bg-[#22c55e] py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >

            {isEditing
              ? "Update Member"
              : "Add Member"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default AddMemberModal;