import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:8081/api/auth/login",
        formData
      );

      // Wrong Password Check
      if (
        response.data === "Invalid Password"
      ) {

        alert("Wrong Password ❌");

        return;
      }

      // Save JWT Token
      localStorage.setItem(
        "token",
        response.data
      );

      alert("Login Successful 🔥");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

        {/* Header */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-[#111827]">
            Gym Admin
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Email */}
          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
            />

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
              className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-[#22c55e]"
            />

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#22c55e] py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;