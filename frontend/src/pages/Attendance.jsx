import { useEffect, useState } from "react";

import axios from "../utils/axiosConfig";

import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";

import AddAttendanceModal from "../components/AddAttendanceModal";

function Attendance() {

  const [searchTerm, setSearchTerm] =
    useState("");

  const [attendance, setAttendance] =
    useState([]);

  const [openModal, setOpenModal] =
    useState(false);

  const [editAttendance, setEditAttendance] =
    useState(null);

  const [isEditing, setIsEditing] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [currentPage, setCurrentPage] =
    useState(1);

  const attendancePerPage = 5;

  // Fetch Attendance
  useEffect(() => {

    fetchAttendance();

  }, []);

  // GET Attendance
  const fetchAttendance = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "/api/attendance"
      );

      setAttendance(
        response.data || []
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch attendance ❌"
      );

    } finally {

      setLoading(false);
    }
  };

  // ADD Attendance
  const addAttendance = async (
    newAttendance
  ) => {

    try {

      const response = await axios.post(
        "/api/attendance",
        newAttendance
      );

      setAttendance([
        ...attendance,
        response.data,
      ]);

      toast.success(
        "Attendance Added Successfully ✅"
      );

      setOpenModal(false);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to add attendance ❌"
      );
    }
  };

  // UPDATE Attendance
  const updateAttendance = async (
    updatedAttendance
  ) => {

    try {

      const response = await axios.put(
        `/api/attendance/${updatedAttendance.id}`,
        updatedAttendance
      );

      const updatedAttendanceList =
        attendance.map((item) =>
          item.id === updatedAttendance.id
            ? response.data
            : item
        );

      setAttendance(
        updatedAttendanceList
      );

      toast.success(
        "Attendance Updated Successfully ✅"
      );

      setOpenModal(false);

      setEditAttendance(null);

      setIsEditing(false);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to update attendance ❌"
      );
    }
  };

  // DELETE Attendance
  const deleteAttendance = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this attendance?"
      );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `/api/attendance/${id}`
      );

      const updatedAttendance =
        attendance.filter(
          (item) =>
            item.id !== id
        );

      setAttendance(
        updatedAttendance
      );

      toast.success(
        "Attendance Deleted Successfully ✅"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to delete attendance ❌"
      );
    }
  };

  // Filter Attendance
  const filteredAttendance =
    attendance.filter((item) =>
      item.memberName
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  // Statistics
  const totalMembers =
    attendance.length;

  const presentMembers =
    attendance.filter(
      (item) =>
        item.status === "Present"
    ).length;

  const absentMembers =
    attendance.filter(
      (item) =>
        item.status === "Absent"
    ).length;

  const attendancePercentage =
    totalMembers > 0
      ? Math.round(
          (presentMembers /
            totalMembers) *
            100
        )
      : 0;

  // Pagination
  const indexOfLastAttendance =
    currentPage * attendancePerPage;

  const indexOfFirstAttendance =
    indexOfLastAttendance -
    attendancePerPage;

  const currentAttendance =
    filteredAttendance.slice(
      indexOfFirstAttendance,
      indexOfLastAttendance
    );

  const totalPages = Math.ceil(
    filteredAttendance.length /
      attendancePerPage
  );

  return (
    <>
      <DashboardLayout>

        <div>

          {/* Header */}
          <div className="flex justify-between items-center mb-6">

            <div>

              <h1 className="text-3xl font-bold">
                Attendance Management
              </h1>

              <p className="text-gray-500 mt-1">
                Track daily gym attendance
              </p>

            </div>

            <button
              onClick={() => {

                setOpenModal(true);

                setIsEditing(false);

                setEditAttendance(null);
              }}
              className="bg-[#22c55e] text-white px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              + Mark Attendance
            </button>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#22c55e]">

              <h2 className="text-gray-500 text-lg">
                Total Members
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {totalMembers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-500">

              <h2 className="text-gray-500 text-lg">
                Present Today
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {presentMembers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-red-500">

              <h2 className="text-gray-500 text-lg">
                Absent Today
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {absentMembers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-yellow-500">

              <h2 className="text-gray-500 text-lg">
                Attendance Rate
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {attendancePercentage}%
              </h1>

            </div>

          </div>

          {/* Search */}
          <div className="bg-white p-4 rounded-2xl shadow-md mb-6">

            <input
              type="text"
              placeholder="Search attendance..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
            />

          </div>

          {/* Loading */}
          {loading ? (

            <div className="bg-white p-10 rounded-2xl shadow-md text-center">

              <h1 className="text-2xl font-bold">
                Loading Attendance...
              </h1>

            </div>

          ) : filteredAttendance.length === 0 ? (

            <div className="bg-white p-10 rounded-2xl shadow-md text-center">

              <h1 className="text-2xl font-bold text-gray-500">
                No Attendance Found
              </h1>

            </div>

          ) : (

            <div className="bg-white rounded-2xl shadow-md overflow-hidden">

              <table className="w-full">

                <thead className="bg-[#111827] text-white">

                  <tr>

                    <th className="p-4 text-left">
                      ID
                    </th>

                    <th className="p-4 text-left">
                      Member Name
                    </th>

                    <th className="p-4 text-left">
                      Date
                    </th>

                    <th className="p-4 text-left">
                      Status
                    </th>

                    <th className="p-4 text-left">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {currentAttendance.map(
                    (item) => (

                      <tr
                        key={item.id}
                        className="border-b hover:bg-gray-50"
                      >

                        <td className="p-4">
                          {item.id}
                        </td>

                        <td className="p-4 font-medium">
                          {item.memberName}
                        </td>

                        <td className="p-4">
                          {item.date}
                        </td>

                        <td className="p-4">

                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium
                            
                            ${
                              item.status ===
                              "Present"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {item.status}
                          </span>

                        </td>

                        <td className="p-4 flex gap-3">

                          <button
                            onClick={() => {

                              setEditAttendance(
                                item
                              );

                              setIsEditing(
                                true
                              );

                              setOpenModal(
                                true
                              );
                            }}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              deleteAttendance(
                                item.id
                              )
                            }
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                          >
                            Delete
                          </button>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

              {/* Pagination */}
              <div className="flex justify-between items-center p-4">

                <button
                  onClick={() =>
                    setCurrentPage(
                      currentPage - 1
                    )
                  }
                  disabled={
                    currentPage === 1
                  }
                  className="bg-[#111827] text-white px-4 py-2 rounded-lg disabled:opacity-50"
                >
                  Previous
                </button>

                <p className="font-medium">
                  Page {currentPage} of{" "}
                  {totalPages || 1}
                </p>

                <button
                  onClick={() =>
                    setCurrentPage(
                      currentPage + 1
                    )
                  }
                  disabled={
                    currentPage ===
                    totalPages ||
                    totalPages === 0
                  }
                  className="bg-[#22c55e] text-white px-4 py-2 rounded-lg font-medium disabled:opacity-50"
                >
                  Next
                </button>

              </div>

            </div>

          )}

        </div>

      </DashboardLayout>

      {/* Modal */}
      <AddAttendanceModal
        isOpen={openModal}
        onClose={() => {

          setOpenModal(false);

          setEditAttendance(null);

          setIsEditing(false);
        }}
        addAttendance={addAttendance}
        editAttendance={editAttendance}
        isEditing={isEditing}
        updateAttendance={updateAttendance}
      />

    </>
  );
}

export default Attendance;