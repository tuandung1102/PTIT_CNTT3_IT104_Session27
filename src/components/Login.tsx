import React from "react";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <form className="flex flex-col w-[500px] gap-3 p-8 rounded-2xl shadow-2xl">
        <h2 className="font-medium text-2xl w-[100%] text-center">
          Login account
        </h2>
        <label htmlFor="email" className="font-medium">
          Your Email
        </label>
        <input
          type="email"
          id="email"
          className="bg-[#eeeeee] border-[#f9fafb] h-[40px] px-2 py-1 rounded outline-none"
          placeholder="name@company.com"
        />
        <label htmlFor="password" className="font-medium">
          Password
        </label>
        <input
          type="password"
          id="password"
          placeholder="********"
          className="bg-[#eeeeee] border-[#f9fafb] h-[40px] px-2 py-1 rounded outline-none"
        />
        <button className="p-2 text-white bg-[#2563eb] rounded mt-7">
          Login an account
        </button>
        <p className="w-[100%] text-center font-light">
          Don't have an account?{" "}
          <Link to="/register" className="font-medium text-gray-600">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}