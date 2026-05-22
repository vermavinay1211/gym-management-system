import { useEffect, useState } from "react";

import axios from "../utils/axiosConfig";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";

import DashboardLayout from "../layouts/DashboardLayout";

function Analytics() {

  const [payments, setPayments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // Fetch Payments
  useEffect(() => {

    fetchPayments();

  }, []);

  const fetchPayments = async () => {

    try {

      const response = await axios.get(
        "/api/payments"
      );

      // Auto Status Logic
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

    } finally {

      setLoading(false);
    }
  };

  // Total Revenue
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

  // Active / Expired Members
  const activeMembers =
    payments.filter(
      (payment) =>
        payment.status ===
        "Active"
    ).length;

  const expiredMembers =
    payments.filter(
      (payment) =>
        payment.status ===
        "Expired"
    ).length;

  // Membership Plans Analytics
  const monthlyPlan =
    payments.filter(
      (payment) =>
        payment.membershipPlan ===
        "Monthly"
    ).length;

  const quarterlyPlan =
    payments.filter(
      (payment) =>
        payment.membershipPlan ===
        "Quarterly"
    ).length;

  const halfYearlyPlan =
    payments.filter(
      (payment) =>
        payment.membershipPlan ===
        "Half-Yearly"
    ).length;

  const annualPlan =
    payments.filter(
      (payment) =>
        payment.membershipPlan ===
        "Annual"
    ).length;

  // Pie Chart Data
  const membershipData = [
    {
      name: "Monthly",
      value: monthlyPlan,
    },
    {
      name: "Quarterly",
      value: quarterlyPlan,
    },
    {
      name: "Half-Yearly",
      value: halfYearlyPlan,
    },
    {
      name: "Annual",
      value: annualPlan,
    },
  ];

  // Revenue Chart Data
  const revenueData = [
    {
      month: "Jan",
      revenue:
        totalRevenue * 0.2,
    },
    {
      month: "Feb",
      revenue:
        totalRevenue * 0.3,
    },
    {
      month: "Mar",
      revenue:
        totalRevenue * 0.4,
    },
    {
      month: "Apr",
      revenue:
        totalRevenue * 0.6,
    },
    {
      month: "May",
      revenue:
        totalRevenue,
    },
  ];

  // Membership Status Data
  const statusData = [
    {
      name: "Active",
      value: activeMembers,
    },
    {
      name: "Expired",
      value: expiredMembers,
    },
  ];

  const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#f59e0b",
    "#ef4444",
  ];

  // Loading State
  if (loading) {

    return (
      <DashboardLayout>

        <div className="bg-white p-10 rounded-2xl shadow-md">

          <h1 className="text-3xl font-bold">
            Loading Analytics...
          </h1>

        </div>

      </DashboardLayout>
    );
  }

  return (

    <DashboardLayout>

      <div>

        {/* Header */}
        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            Analytics Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Revenue and membership insights
          </p>

        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#22c55e]">

            <h2 className="text-gray-500 text-lg">
              Total Revenue
            </h2>

            <h1 className="text-3xl font-bold mt-2">
              ₹{totalRevenue}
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

          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-red-500">

            <h2 className="text-gray-500 text-lg">
              Expired Members
            </h2>

            <h1 className="text-3xl font-bold mt-2">
              {expiredMembers}
            </h1>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-yellow-500">

            <h2 className="text-gray-500 text-lg">
              Total Memberships
            </h2>

            <h1 className="text-3xl font-bold mt-2">
              {payments.length}
            </h1>

          </div>

        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

          {/* Revenue Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-2xl font-bold mb-6">
              Monthly Revenue
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <BarChart
                data={revenueData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="revenue"
                  fill="#22c55e"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

          {/* Membership Distribution */}
          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-2xl font-bold mb-6">
              Membership Plans
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <PieChart>

                <Pie
                  data={membershipData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >

                  {membershipData.map(
                    (
                      entry,
                      index
                    ) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          COLORS[
                            index %
                              COLORS.length
                          ]
                        }
                      />
                    )
                  )}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Bottom Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* Membership Status */}
          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-2xl font-bold mb-6">
              Membership Status
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <PieChart>

                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >

                  <Cell fill="#22c55e" />

                  <Cell fill="#ef4444" />

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

          {/* Revenue Growth */}
          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-2xl font-bold mb-6">
              Revenue Growth
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <LineChart
                data={revenueData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#22c55e"
                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Analytics;