import { Card } from "antd";
import {  useNavigate, useParams } from "react-router-dom";

export default function TaskDetail() {
  const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  const param = useParams();
  const navigate=useNavigate();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const task = tasks.find((t: any) => String(t.id) === String(param.id));
  return(
    <div className="w-[40%] mx-auto mt-8">
      <Card>
        <h2 className="font-medium text-3xl">{task.title}</h2>
        <br />
        <p>{task.description}</p>
        <br />
        <button onClick={()=>navigate(-1)} className="w-[70px] h-[35px] rounded-[5px] bg-blue-500 text-white">Quay lai</button>
      </Card>
    </div>
  );
}