import { NavLink } from 'react-router-dom'

export default function Contact() {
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
        <h2 className="text-3xl font-bold ">Thông tin liên hệ</h2>
        <br />
        <p>
          <b className="font-medium">Email</b>: <span className="font-medium text-[#4f9df6]">nguynvana@gmail.com</span>
        </p>
        <br />
        <p><b className="font-medium">Số điện thoại</b>: 0123 456 789</p>
        <br />
        <p><b className="font-medium">Linkedin</b>: <span className="font-medium text-[#4f9df6]">linkedin.com/in/nguyenvana</span></p>
      </main>
    </div>
  )
}