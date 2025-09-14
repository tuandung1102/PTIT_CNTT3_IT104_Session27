import { List } from "antd";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const tasks = [
    {
      id: 1,
      title: "Học React Router",
      description: "Làm quen với Dynamic Routes và useNavigate",
    },
    {
      id: 2,
      title: "Ôn lại Tailwind",
      description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
    },
    {
      id: 3,

      title: "Hoàn thành BTVN",

      description: "Đẩy code lên GitHub và nộp link",
    },
  ];
  const navigate = useNavigate();
  localStorage.setItem("tasks", JSON.stringify(tasks));

  const handleSubmit = (id: number) => {
    navigate(`/task/${id}`);
  };
  return (
    <div>
      <h1  className="text-center font-bold text-4xl p-4">Danh sách công việc</h1>
      <div className="flex flex-col items-center">
        <List
        className="w-[40%]"
          size="large"
          bordered
          dataSource={tasks}
          renderItem={(item) => (
            <List.Item>
              <div>
                <h3 className="font-medium text-2xl">{item.title}</h3>
                <p>{item.description}</p>
                <br />
                <button
                  className="text-[#1064ff]"
                  onClick={() => handleSubmit(item.id)}
                >
                  Xem chi tiet
                </button>
              </div>
            </List.Item>
          )}
        />
      </div>
    </div>
  );
}