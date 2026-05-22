import { useEffect, useState } from "react";

import axios from "../utils/axiosConfig";

import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";

import AddTrainerModal from "../components/AddTrainerModal";

function Trainers() {

  const [searchTerm, setSearchTerm] =
    useState("");

  const [trainers, setTrainers] =
    useState([]);

  const [openModal, setOpenModal] =
    useState(false);

  const [editTrainer, setEditTrainer] =
    useState(null);

  const [isEditing, setIsEditing] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [currentPage, setCurrentPage] =
    useState(1);

  const trainersPerPage = 5;

  // Fetch Trainers
  useEffect(() => {

    fetchTrainers();

  }, []);

  // GET Trainers
  const fetchTrainers = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "/api/trainers"
      );

      setTrainers(
        response.data || []
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch trainers ❌"
      );

    } finally {

      setLoading(false);
    }
  };

  // ADD Trainer
  const addTrainer = async (
    newTrainer
  ) => {

    try {

      const response = await axios.post(
        "/api/trainers",
        newTrainer
      );

      setTrainers([
        ...trainers,
        response.data,
      ]);

      toast.success(
        "Trainer Added Successfully ✅"
      );

      setOpenModal(false);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to add trainer ❌"
      );
    }
  };

  // UPDATE Trainer
  const updateTrainer = async (
    updatedTrainer
  ) => {

    try {

      const response = await axios.put(
        `/api/trainers/${updatedTrainer.id}`,
        updatedTrainer
      );

      const updatedTrainers =
        trainers.map((trainer) =>
          trainer.id === updatedTrainer.id
            ? response.data
            : trainer
        );

      setTrainers(updatedTrainers);

      toast.success(
        "Trainer Updated Successfully ✅"
      );

      setOpenModal(false);

      setEditTrainer(null);

      setIsEditing(false);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to update trainer ❌"
      );
    }
  };

  // DELETE Trainer
  const deleteTrainer = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this trainer?"
      );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `/api/trainers/${id}`
      );

      const updatedTrainers =
        trainers.filter(
          (trainer) =>
            trainer.id !== id
        );

      setTrainers(updatedTrainers);

      toast.success(
        "Trainer Deleted Successfully ✅"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to delete trainer ❌"
      );
    }
  };

  // Filter Trainers
  const filteredTrainers =
    trainers.filter((trainer) =>
      trainer.name
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  // Statistics
  const totalTrainers =
    trainers.length;

  const activeTrainers =
    trainers.filter(
      (trainer) =>
        trainer.status ===
        "Active"
    ).length;

  const inactiveTrainers =
    trainers.filter(
      (trainer) =>
        trainer.status ===
        "Inactive"
    ).length;

  const totalSalary =
    trainers.reduce(
      (total, trainer) =>
        total +
        parseInt(
          trainer.salary
            ?.replace("₹", "")
            ?.replace(",", "") || 0
        ),
      0
    );

  // Pagination
  const indexOfLastTrainer =
    currentPage * trainersPerPage;

  const indexOfFirstTrainer =
    indexOfLastTrainer -
    trainersPerPage;

  const currentTrainers =
    filteredTrainers.slice(
      indexOfFirstTrainer,
      indexOfLastTrainer
    );

  const totalPages = Math.ceil(
    filteredTrainers.length /
      trainersPerPage
  );

  return (
    <>
      <DashboardLayout>

        <div>

          {/* Header */}
          <div className="flex justify-between items-center mb-6">

            <div>

              <h1 className="text-3xl font-bold">
                Trainers Management
              </h1>

              <p className="text-gray-500 mt-1">
                Manage gym trainers and staff
              </p>

            </div>

            <button
              onClick={() => {

                setOpenModal(true);

                setIsEditing(false);

                setEditTrainer(null);
              }}
              className="bg-[#22c55e] px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              + Add Trainer
            </button>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#22c55e]">

              <h2 className="text-gray-500 text-lg">
                Total Trainers
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {totalTrainers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-500">

              <h2 className="text-gray-500 text-lg">
                Active Trainers
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {activeTrainers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-yellow-500">

              <h2 className="text-gray-500 text-lg">
                Inactive Trainers
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {inactiveTrainers}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-red-500">

              <h2 className="text-gray-500 text-lg">
                Total Salary
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                ₹{totalSalary}
              </h1>

            </div>

          </div>

          {/* Search */}
          <div className="bg-white p-4 rounded-2xl shadow-md mb-6">

            <input
              type="text"
              placeholder="Search trainers..."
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
                Loading Trainers...
              </h1>

            </div>

          ) : filteredTrainers.length === 0 ? (

            <div className="bg-white p-10 rounded-2xl shadow-md text-center">

              <h1 className="text-2xl font-bold text-gray-500">
                No Trainers Found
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
                      Trainer Name
                    </th>

                    <th className="p-4 text-left">
                      Specialization
                    </th>

                    <th className="p-4 text-left">
                      Experience
                    </th>

                    <th className="p-4 text-left">
                      Salary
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

                  {currentTrainers.map((trainer) => (

                    <tr
                      key={trainer.id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-4">
                        {trainer.id}
                      </td>

                      <td className="p-4 font-medium">
                        {trainer.name}
                      </td>

                      <td className="p-4">

                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">

                          {trainer.specialization}

                        </span>

                      </td>

                      <td className="p-4">
                        {trainer.experience}
                      </td>

                      <td className="p-4">
                        {trainer.salary}
                      </td>

                      <td className="p-4">

                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium
                          
                          ${
                            trainer.status ===
                            "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {trainer.status}
                        </span>

                      </td>

                      <td className="p-4 flex gap-3">

                        <button
                          onClick={() => {

                            setEditTrainer(
                              trainer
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
                            deleteTrainer(
                              trainer.id
                            )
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
                  Page {currentPage} of{" "}
                  {totalPages}
                </p>

                <button
                  onClick={() =>
                    setCurrentPage(
                      currentPage + 1
                    )
                  }
                  disabled={
                    currentPage ===
                    totalPages
                  }
                  className="bg-[#22c55e] px-4 py-2 rounded-lg font-medium disabled:opacity-50"
                >
                  Next
                </button>

              </div>

            </div>

          )}

        </div>

      </DashboardLayout>

      {/* Modal */}
      <AddTrainerModal
        isOpen={openModal}
        onClose={() => {

          setOpenModal(false);

          setEditTrainer(null);

          setIsEditing(false);
        }}
        addTrainer={addTrainer}
        editTrainer={editTrainer}
        isEditing={isEditing}
        updateTrainer={updateTrainer}
      />

    </>
  );
}

export default Trainers;