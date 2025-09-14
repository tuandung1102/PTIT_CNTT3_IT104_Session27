import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password || !confirm) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      return;
    }
    if (password !== confirm) {
      setError("Mật khẩu nhập lại không khớp.");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (users.find((u: any) => u.email === email)) {
      setError("Email đã tồn tại.");
      return;
    }
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Đăng ký thành công!");
    navigate("/login");
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-[500px] gap-3 p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="font-medium text-2xl w-[100%] text-center">
          Register account
        </h2>
        {error && <div className="text-red-500 text-center">{error}</div>}
        <label htmlFor="email" className="font-medium">
          Your Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-[#eeeeee] border-[#f9fafb] h-[40px] px-2 py-1 rounded outline-none"
          placeholder="name@company.com"
        />
        <label htmlFor="password" className="font-medium">
          Password
        </label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="********"
          className="bg-[#eeeeee] border-[#f9fafb] h-[40px] px-2 py-1 rounded outline-none"
        />
        <label htmlFor="confirm" className="font-medium">
          Confirm Password
        </label>
        <input
          type="password"
          id="confirm"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="********"
          className="bg-[#eeeeee] border-[#f9fafb] h-[40px] px-2 py-1 rounded outline-none"
        />
        <button className="p-2 text-white bg-[#2563eb] rounded mt-7">
          Register an account
        </button>
        <p className="w-[100%] text-center font-light">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-gray-600">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}