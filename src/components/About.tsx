import { NavLink } from "react-router-dom";

export default function About() {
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
        <h2 className="text-3xl font-bold ">Giới thiệu bản thân</h2>
        <br />
        <p>
          Xin chào! Tôi là <span className="font-medium text-[#4f9df6]">Nguyễn Văn A</span>, một lập trình viên Frontend đầy đam mê.
          Tôi yêu thích việc xây dựng các ứng dụng web hiện đại và tối ưu trải
          nghiệm người dùng.
        </p>
        <br />
        <p><b className="font-medium">Sở thích</b>: Đọc sách, viết code và đi du lịch.</p>
        <br />
        <p><b className="font-medium">Mục tiêu</b>: Trở thành một lập trình viên xuất sắc và tạo ra những sản phẩm công nghệ có giá trị!</p>
      </main>
    </div>
  );
}