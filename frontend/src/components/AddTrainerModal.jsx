import { useEffect, useState } from "react";

function AddTrainerModal({
  isOpen,
  onClose,
  addTrainer,
  editTrainer,
  isEditing,
  updateTrainer,
}) {

  const [formData, setFormData] =
    useState({
      name: "",
      specialization: "",
      experience: "",
      salary: "",
      status: "Active",
    });

  // Edit Mode
  useEffect(() => {

  if (isOpen) {

    if (editTrainer) {

      setFormData(editTrainer);

    } else {

      setFormData({
        name: "",
        specialization: "",
        experience: "",
        salary: "",
        status: "Active",
      });
    }
  }

}, [editTrainer, isOpen]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.specialization ||
      !formData.experience ||
      !formData.salary
    ) {

      alert("All fields are required ❌");

      return;
    }

    if (isNaN(formData.salary)) {

      alert("Salary must be number ❌");

      return;
    }

    const formattedData = {
      ...formData,
      salary: `₹${formData.salary}`,
    };

    if (isEditing) {

      updateTrainer(formattedData);

    } else {

      addTrainer(formattedData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

      <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">

          {isEditing
            ? "Edit Trainer"
            : "Add Trainer"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Trainer Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            value={formData.specialization}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience"
            value={formData.experience}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          <input
            type="text"
            name="salary"
            placeholder="Salary"
            value={formData.salary.replace("₹", "")}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          >

            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>

          </select>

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
                ? "Update Trainer"
                : "Add Trainer"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddTrainerModal;