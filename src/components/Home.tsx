import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <header className="bg-[#007bff] text-white h-[80px] text-3xl">
        <nav className="flex justify-evenly p-3">
          <NavLink to="/">
            {({ isActive }) => (
              <span className={isActive ? "border-b" : ""}>Home</span>
            )}
          </NavLink>
          <NavLink to="/about">
            {({ isActive }) => (
              <span className={isActive ? "border-b" : ""}>About</span>
            )}
          </NavLink>
          <NavLink to="/contact">
            {({ isActive }) => (
              <span className={isActive ? "border-b" : ""}>Contact</span>
            )}
          </NavLink>
        </nav>
      </header>
      <main className="text-center mt-[100px]">
        <h2 className="text-3xl font-bold ">Chào mừng đến với ứng dụng giới thiệu bản thân!</h2>
        <br />
        <p>
          Đây là ứng dụng đơn giản giúp bạn tìm hiểu thêm về tôi. Hãy khám phá
          các trang khác để biết thêm chi tiết!
        </p>
      </main>
    </div>
  );
}