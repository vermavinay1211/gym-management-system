import { useEffect, useState } from "react";

import axios from "../utils/axiosConfig";

import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";

import AddPaymentModal from "../components/AddPaymentModal";

function Payments() {

  const [searchTerm, setSearchTerm] =
    useState("");

  const [payments, setPayments] =
    useState([]);

  const [openModal, setOpenModal] =
    useState(false);

  const [editPayment, setEditPayment] =
    useState(null);

  const [isEditing, setIsEditing] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [currentPage, setCurrentPage] =
    useState(1);

  const paymentsPerPage = 5;

  // Fetch Payments
  useEffect(() => {

    fetchPayments();

  }, []);

  // GET Payments
  const fetchPayments = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "/api/payments"
      );

      const updatedPayments =
        response.data.map((payment) => {

          const today =
            new Date();

          const expiry =
            new Date(
              payment.expiryDate
            );

          today.setHours(
            0,
            0,
            0,
            0
          );

          expiry.setHours(
            0,
            0,
            0,
            0
          );

          return {
            ...payment,
            status:
              expiry >= today
                ? "Active"
                : "Expired",
          };
        });

      setPayments(updatedPayments);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch payments ❌"
      );

    } finally {

      setLoading(false);
    }
  };

  // ADD Payment
  const addPayment = async (
    newPayment
  ) => {

    try {

      const response = await axios.post(
        "/api/payments",
        newPayment
      );

      const paymentData = {
        ...response.data,
        status: "Active",
      };

      setPayments([
        ...payments,
        paymentData,
      ]);

      toast.success(
        "Payment Added Successfully ✅"
      );

      setOpenModal(false);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to add payment ❌"
      );
    }
  };

  // UPDATE Payment
  const updatePayment = async (
    updatedPayment
  ) => {

    try {

      const response = await axios.put(
        `/api/payments/${updatedPayment.id}`,
        updatedPayment
      );

      const updatedPayments =
        payments.map((payment) =>
          payment.id === updatedPayment.id
            ? response.data
            : payment
        );

      setPayments(updatedPayments);

      toast.success(
        "Payment Updated Successfully ✅"
      );

      setOpenModal(false);

      setEditPayment(null);

      setIsEditing(false);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to update payment ❌"
      );
    }
  };

  // DELETE Payment
  const deletePayment = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this payment?"
      );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `/api/payments/${id}`
      );

      const updatedPayments =
        payments.filter(
          (payment) =>
            payment.id !== id
        );

      setPayments(updatedPayments);

      toast.success(
        "Payment Deleted Successfully ✅"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to delete payment ❌"
      );
    }
  };

  // Filter Payments
  const filteredPayments =
    payments.filter((payment) =>
      payment.memberName
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  // Statistics
  const totalPayments =
    payments.length;

  const activePayments =
    payments.filter(
      (payment) =>
        payment.status ===
        "Active"
    ).length;

  const expiredPayments =
    payments.filter(
      (payment) =>
        payment.status ===
        "Expired"
    ).length;

  const totalRevenue =
    payments.reduce(
      (total, payment) =>
        total +
        parseInt(
          payment.amount
            ?.replace("₹", "")
            ?.replace(",", "") || 0
        ),
      0
    );

  // Pagination
  const indexOfLastPayment =
    currentPage * paymentsPerPage;

  const indexOfFirstPayment =
    indexOfLastPayment -
    paymentsPerPage;

  const currentPayments =
    filteredPayments.slice(
      indexOfFirstPayment,
      indexOfLastPayment
    );

  const totalPages = Math.ceil(
    filteredPayments.length /
      paymentsPerPage
  );

  return (
    <>
      <DashboardLayout>

        <div>

          {/* Header */}
          <div className="flex justify-between items-center mb-6">

            <div>

              <h1 className="text-3xl font-bold">
                Payments Management
              </h1>

              <p className="text-gray-500 mt-1">
                Manage gym payments and revenue
              </p>

            </div>

            <button
              onClick={() => {

                setOpenModal(true);

                setIsEditing(false);

                setEditPayment(null);
              }}
              className="bg-[#22c55e] text-white px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              + Add Payment
            </button>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#22c55e]">

              <h2 className="text-gray-500 text-lg">
                Total Payments
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {totalPayments}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-500">

              <h2 className="text-gray-500 text-lg">
                Active Memberships
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {activePayments}
              </h1>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-yellow-500">

              <h2 className="text-gray-500 text-lg">
                Expired Memberships
              </h2>

              <h1 className="text-3xl font-bold mt-2">
                {expiredPayments}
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
              placeholder="Search payments..."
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
                Loading Payments...
              </h1>

            </div>

          ) : filteredPayments.length === 0 ? (

            <div className="bg-white p-10 rounded-2xl shadow-md text-center">

              <h1 className="text-2xl font-bold text-gray-500">
                No Payments Found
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
                      Membership Plan
                    </th>

                    <th className="p-4 text-left">
                      Amount
                    </th>

                    <th className="p-4 text-left">
                      Start Date
                    </th>

                    <th className="p-4 text-left">
                      Expiry Date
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

                  {currentPayments.map((payment) => (

                    <tr
                      key={payment.id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-4">
                        {payment.id}
                      </td>

                      <td className="p-4 font-medium">
                        {payment.memberName}
                      </td>

                      <td className="p-4">
                        {payment.membershipPlan}
                      </td>

                      <td className="p-4">
                        {payment.amount}
                      </td>

                      <td className="p-4">
                        {payment.startDate}
                      </td>

                      <td className="p-4">
                        {payment.expiryDate}
                      </td>

                      <td className="p-4">

                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium
                          
                          ${
                            payment.status ===
                            "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {payment.status}
                        </span>

                      </td>

                      <td className="p-4 flex gap-3">

                        <button
                          onClick={() => {

                            setEditPayment(
                              payment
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
                            deletePayment(
                              payment.id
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
      <AddPaymentModal
        isOpen={openModal}
        onClose={() => {

          setOpenModal(false);

          setEditPayment(null);

          setIsEditing(false);
        }}
        addPayment={addPayment}
        editPayment={editPayment}
        isEditing={isEditing}
        updatePayment={updatePayment}
      />
    </>
  );
}

export default Payments;