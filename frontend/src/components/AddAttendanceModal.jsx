import { useEffect, useState } from "react";

function AddAttendanceModal({
  isOpen,
  onClose,
  addAttendance,
  editAttendance,
  isEditing,
  updateAttendance,
}) {

  const [formData, setFormData] =
    useState({
      memberName: "",
      date: "",
      status: "Present",
    });

  // Edit Mode
  useEffect(() => {

    if (isOpen) {

      if (editAttendance) {

        setFormData(editAttendance);

      } else {

        setFormData({
          memberName: "",
          date: "",
          status: "Present",
        });
      }
    }

  }, [editAttendance, isOpen]);

  // Handle Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit
  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !formData.memberName ||
      !formData.date
    ) {

      alert(
        "All fields are required ❌"
      );

      return;
    }

    if (isEditing) {

      updateAttendance(formData);

    } else {

      addAttendance(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

      <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">

          {isEditing
            ? "Edit Attendance"
            : "Add Attendance"}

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

          {/* Date */}
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          />

          {/* Status */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
          >

            <option value="Present">
              Present
            </option>

            <option value="Absent">
              Absent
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
                ? "Update Attendance"
                : "Add Attendance"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddAttendanceModal;