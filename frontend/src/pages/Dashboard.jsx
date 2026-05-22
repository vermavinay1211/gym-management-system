import { useEffect, useState } from "react";

import axios from "../utils/axiosConfig";

import DashboardLayout from "../layouts/DashboardLayout";

import DashboardCard from "../components/DashboardCard";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Dashboard() {

  const [members, setMembers] =
    useState([]);

  const [payments, setPayments] =
    useState([]);

  const [attendance, setAttendance] =
    useState([]);

  const [trainers, setTrainers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // Fetch Dashboard Data
  useEffect(() => {

    fetchDashboardData();

  }, []);

  const fetchDashboardData = async () => {

    try {

      setLoading(true);

      const [
        membersResponse,
        paymentsResponse,
        attendanceResponse,
        trainersResponse,
      ] = await Promise.all([

        axios.get("/api/members"),

        axios.get("/api/payments"),

        axios.get("/api/attendance"),

        axios.get("/api/trainers"),
      ]);

      setMembers(
        membersResponse.data || []
      );

      setPayments(
        paymentsResponse.data || []
      );

      setAttendance(
        attendanceResponse.data || []
      );

      setTrainers(
        trainersResponse.data || []
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  // Total Members
  const totalMembers =
    members.length;

  // Active Trainers
  const activeTrainers =
    trainers.filter(
      (trainer) =>
        trainer.status === "Active"
    ).length;

  // Total Revenue
  const totalRevenue =
    payments.reduce(
      (total, payment) =>
        total +
        Number(
          payment.amount
            ?.replace("₹", "")
            ?.replace(",", "") || 0
        ),
      0
    );

  // Present Attendance
  const attendanceToday =
    attendance.filter(
      (item) =>
        item.status === "Present"
    ).length;

  // Active Memberships
  const activeMemberships =
    payments.filter(
      (payment) =>
        payment.status === "Active"
    ).length;

  // Expired Memberships
  const expiredMemberships =
    payments.filter(
      (payment) =>
        payment.status === "Expired"
    ).length;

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
        totalRevenue * 0.8,
    },

    {
      month: "Jun",
      revenue:
        totalRevenue,
    },
  ];

  // Loading State
  if (loading) {

    return (

      <DashboardLayout>

        <div className="bg-white p-10 rounded-2xl shadow-md">

          <h1 className="text-3xl font-bold">
            Loading Dashboard...
          </h1>

        </div>

      </DashboardLayout>
    );
  }

  return (

    <DashboardLayout>

      <div>

        {/* Header */}
        <div className="mb-6">

          <h1 className="text-4xl font-bold text-[#111827]">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back 👋
          </p>

        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <DashboardCard
            title="Total Members"
            value={totalMembers}
          />

          <DashboardCard
            title="Active Trainers"
            value={activeTrainers}
          />

          <DashboardCard
            title="Total Revenue"
            value={`₹${totalRevenue}`}
          />

          <DashboardCard
            title="Attendance Today"
            value={attendanceToday}
          />

        </div>

        {/* Extra Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#22c55e]">

            <h2 className="text-gray-500 text-lg">
              Active Memberships
            </h2>

            <h1 className="text-3xl font-bold mt-2 text-green-600">
              {activeMemberships}
            </h1>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-red-500">

            <h2 className="text-gray-500 text-lg">
              Expired Memberships
            </h2>

            <h1 className="text-3xl font-bold mt-2 text-red-500">
              {expiredMemberships}
            </h1>

          </div>

        </div>

        {/* Revenue Analytics */}
        <div className="bg-white mt-8 p-6 rounded-2xl shadow-md">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-2xl font-bold">
              Revenue Analytics
            </h2>

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              Monthly Revenue
            </span>

          </div>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <BarChart data={revenueData}>

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="revenue"
                fill="#22c55e"
                radius={[10, 10, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* Recent Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-lg font-semibold text-gray-500">
              Members Growth
            </h2>

            <h1 className="text-4xl font-bold mt-3 text-[#22c55e]">
              +12%
            </h1>

            <p className="text-gray-400 mt-2">
              Compared to last month
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-lg font-semibold text-gray-500">
              Revenue Growth
            </h2>

            <h1 className="text-4xl font-bold mt-3 text-blue-500">
              +18%
            </h1>

            <p className="text-gray-400 mt-2">
              Compared to last month
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-lg font-semibold text-gray-500">
              Attendance Rate
            </h2>

            <h1 className="text-4xl font-bold mt-3 text-yellow-500">

              {totalMembers > 0
                ? Math.round(
                    (attendanceToday /
                      totalMembers) *
                      100
                  )
                : 0}
              %

            </h1>

            <p className="text-gray-400 mt-2">
              Daily attendance rate
            </p>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;