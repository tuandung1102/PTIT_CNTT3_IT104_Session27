import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import TaskList from "./components/TaskList";
import TaskDetail from "./components/TaskDetail";
import BlogLayout from "./components/BlogLayout";
import Posts from "./components/Posts";
import PostDetail from "./components/PostDetail";
import Ex04 from "./components/Ex4";
import Home_ex6 from "./components/Home_ex6";
import Product_ex6 from "./components/Product_ex6";
import Detail_ex6 from "./components/Detail_ex6";
import Ex07 from "./components/Ex07";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  return (
    <>
      {/* <nav className='flex gap-[20px] p-4'>
          <NavLink to={"/"} >Home</NavLink>
          <NavLink to={"/product"}>Product</NavLink>
          <NavLink to={"/detail"}>Detail</NavLink>
      </nav> */}
      <Routes>
        
        {/* <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/productlist" element={<ProductList />} />
        <Route path="/productlist/:id" element={<ProductDetail />} />

        <Route path="/task" element={<TaskList />} />
        <Route path="/task/:id" element={<TaskDetail />} />

        <Route path="/blog" element={<BlogLayout />}>
          <Route path="/blog/posts" element={<Posts />} />
          <Route path="/blog/posts/:id" element={<PostDetail />} />
        </Route>

        <Route path="/product04" element={<Ex04 />} />

        <Route path="/" element={<Home_ex6 />} />
        <Route path="/product" element={<Product_ex6 />} />
        <Route path="/detail" element={<Detail_ex6 />} /> */}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      {/* <Ex07 /> */}
    </>
  );
}

export default App;