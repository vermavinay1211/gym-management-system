import { useEffect, useState } from "react";

import axios from "../utils/axiosConfig";

import toast from "react-hot-toast";

import AddMemberModal from "../components/AddMemberModal";

import DashboardLayout from "../layouts/DashboardLayout";

function Members() {

  const [openModal, setOpenModal] =
    useState(false);

  const [editMember, setEditMember] =
    useState(null);

  const [isEditing, setIsEditing] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const membersPerPage = 5;

  // Members State
  const [members, setMembers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // Fetch Members
  useEffect(() => {

    fetchMembers();

  }, []);

  // GET Members
  const fetchMembers = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "/api/members"
      );

      setMembers(response.data || []);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch members ❌"
      );

    } finally {

      setLoading(false);
    }
  };

  // ADD Member
  const addMember = async (
    newMember
  ) => {

    try {

      const response = await axios.post(
        "/api/members",
        newMember
      );

      setMembers([
        ...members,
        response.data,
      ]);

      toast.success(
        "Member Added Successfully ✅"
      );

      setOpenModal(false);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to add member ❌"
      );
    }
  };

  // DELETE Member
  const deleteMember = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this member?"
      );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `/api/members/${id}`
      );

      const updatedMembers =
        members.filter(
          (member) =>
            member.id !== id
        );

      setMembers(updatedMembers);

      toast.success(
        "Member Deleted Successfully ✅"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to delete member ❌"
      );
    }
  };

  // UPDATE Member
  const updateMember = async (
    updatedMember
  ) => {

    try {

      const response = await axios.put(
        `/api/members/${updatedMember.id}`,
        updatedMember
      );

      const updatedMembers =
        members.map((member) =>
          member.id === updatedMember.id
            ? response.data
            : member
        );

      setMembers(updatedMembers);

      toast.success(
        "Member Updated Successfully ✅"
      );

      setOpenModal(false);

      setIsEditing(false);

      setEditMember(null);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to update member ❌"
      );
    }
  };

  // Filter Members
  const filteredMembers =
    members.filter((member) =>
      member.name
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  // Statistics
  const totalMembers =
    members.length;

  const activeMembers =
    members.filter(
      (member) =>
        member.status ===
        "Active"
    ).length;

  const pendingMembers =
    members.filter(
      (member) =>
        member.status ===
        "Pending"
    ).length;

  const totalRevenue =
    members.reduce(
      (total, member) =>
        total +
        parseInt(
          member.amount
            ?.replace("₹", "")
            ?.replace(",", "") || 0
        ),
      0
    );

  // Pagination
  const indexOfLastMember =
    currentPage * membersPerPage;

  const indexOfFirstMember =
    indexOfLastMember -
    membersPerPage;

  const currentMembers =
    filteredMembers.slice(
      indexOfFirstMember,
      indexOfLastMember
    );

  const totalPages = Math.ceil(
    filteredMembers.length /
      membersPerPage
  );

  return (
    <>
      <DashboardLayout>

        <div>

          {/* Header */}
          <div className="flex justify-between items-center mb-6">

            <div>

              <h1 className="text-3xl font-bold">
                Members Management
              </h1>

              <p className="text-gray-500 mt-1">
                Manage gym members efficiently
              </p>

            </div>

            <button
              onClick={() => {

                setOpenModal(true);

                setIsEditing(false);

                setEditMember(null);
              }}
              className="bg-[#22c55e] text-white px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              + Add Member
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
                Active Members
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {activeMembers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-yellow-500">

              <h2 className="text-gray-500 text-lg">
                Pending Members
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {pendingMembers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-red-500">

              <h2 className="text-gray-500 text-lg">
                Total Revenue
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                ₹{totalRevenue}
              </h1>

            </div>

          </div>

          {/* Search */}
          <div className="bg-white p-4 rounded-2xl shadow-md mb-6">

            <input
              type="text"
              placeholder="Search members..."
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
                Loading Members...
              </h1>

            </div>

          ) : filteredMembers.length === 0 ? (

            <div className="bg-white p-10 rounded-2xl shadow-md text-center">

              <h1 className="text-2xl font-bold text-gray-500">
                No Members Found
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
                      Name
                    </th>

                    <th className="p-4 text-left">
                      Plan
                    </th>

                    <th className="p-4 text-left">
                      Status
                    </th>

                    <th className="p-4 text-left">
                      Amount
                    </th>

                    <th className="p-4 text-left">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {currentMembers.map((member) => (

                    <tr
                      key={member.id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-4">
                        {member.id}
                      </td>

                      <td className="p-4 font-medium">
                        {member.name}
                      </td>

                      <td className="p-4">
                        {member.plan}
                      </td>

                      <td className="p-4">

                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium
                          
                          ${
                            member.status ===
                            "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {member.status}
                        </span>

                      </td>

                      <td className="p-4">
                        {member.amount}
                      </td>

                      <td className="p-4 flex gap-3">

                        <button
                          onClick={() => {

                            setEditMember(member);

                            setIsEditing(true);

                            setOpenModal(true);
                          }}
                          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            deleteMember(member.id)
                          }
                          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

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
                  Page {currentPage} of {totalPages}
                </p>

                <button
                  onClick={() =>
                    setCurrentPage(
                      currentPage + 1
                    )
                  }
                  disabled={
                    currentPage === totalPages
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
      <AddMemberModal
        isOpen={openModal}
        onClose={() => {

          setOpenModal(false);

          setIsEditing(false);

          setEditMember(null);
        }}
        addMember={addMember}
        editMember={editMember}
        isEditing={isEditing}
        updateMember={updateMember}
      />

    </>
  );
}

export default Members;