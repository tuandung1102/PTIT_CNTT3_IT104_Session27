import { Link } from "react-router-dom";

export default function Posts() {
  const posts = [
    {
      id: 1,
      name: "Bắt đầu với React",
      description: "Giới thiệu về React và cách khởi tạo dự án.",
      content:
        "React là một thư viện JavaScript phổ biến dùng để xây dựng giao diện người dùng. Bài viết này sẽ giúp bạn hiểu được các khái niệm cơ bản về React, lý do nên sử dụng React trong phát triển web hiện đại. Bạn sẽ biết cách tạo một dự án React mới bằng công cụ create-react-app, cấu trúc thư mục và các thành phần chính trong một ứng dụng React. Ngoài ra, bài viết còn hướng dẫn cách chạy thử dự án đầu tiên và giải thích các file quan trọng.",
    },
    {
      id: 2,
      name: "Sử dụng TailwindCSS",
      description: "Tailwind giúp bạn viết CSS nhanh và tiện lợi...",
      content:
        "TailwindCSS là một framework CSS tiện lợi, giúp bạn xây dựng giao diện nhanh chóng bằng các utility class. Bài viết này hướng dẫn cách cài đặt và tích hợp TailwindCSS vào dự án React. Bạn sẽ học cách sử dụng các class của Tailwind để tạo layout, màu sắc, khoảng cách mà không cần viết nhiều CSS thủ công. Ngoài ra, bài viết còn chia sẻ một số mẹo tối ưu hóa khi dùng Tailwind trong dự án lớn và cách tùy biến theme theo ý muốn.",
    },
    {
      id: 3,
      name: "Giới thiệu về React Router",
      description: "Điều hướng trong React với React Router DOM...",
      content:
        "React Router là thư viện giúp điều hướng giữa các trang trong ứng dụng React mà không cần tải lại trang. Bài viết này giải thích cách cài đặt và sử dụng React Router để xây dựng các trang web nhiều trang (multi-page). Bạn sẽ biết cách định nghĩa các route, chuyển trang không reload và truyền tham số qua URL. Ngoài ra, bài viết còn đề cập đến các hook hữu ích như useNavigate, useParams và cách bảo vệ route.",
    },
    {
      id: 4,
      name: "Quản lý state với Redux",
      description: "Redux giúp quản lý state tập trung...",
      content:
        "Redux là một thư viện quản lý state mạnh mẽ cho các ứng dụng React. Bài viết này sẽ giới thiệu khái niệm store, action, reducer và cách kết nối Redux với React. Bạn sẽ học cách tổ chức state toàn cục, dispatch action và lấy dữ liệu từ store. Ngoài ra, bài viết còn hướng dẫn sử dụng Redux Toolkit để đơn giản hóa code và chia sẻ một số best practice khi làm việc với Redux.",
    },
    {
      id: 5,
      name: "Hooks trong React",
      description: "useState, useEffect và các hook phổ biến...",
      content:
        "Hooks là tính năng mạnh mẽ giúp bạn sử dụng state và các tính năng khác của React mà không cần viết class. Bài viết này giải thích cách sử dụng các hook như useState, useEffect để quản lý state, side effect và tái sử dụng logic trong component. Bạn sẽ biết khi nào nên dùng useContext, useReducer và custom hook. Ngoài ra, bài viết còn chia sẻ một số lưu ý khi làm việc với hook để tránh lỗi phổ biến.",
    },
  ];

  localStorage.setItem("posts", JSON.stringify(posts));
  return (
    <div>
      <div className="flex flex-col gap-3">
        <h2 className="font-bold text-3xl">Danh sách bài viết</h2>
        {posts.map((post) => (
          <div key={post.id} className="border rounded-[5px] p-2 bg-gray-50">
            <Link
              to={`/blog/posts/${post.id}`}
              className="font-semibold text-blue-700 hover:underline text-lg"
            >
              {post.name}
            </Link>
            <p>{post.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}