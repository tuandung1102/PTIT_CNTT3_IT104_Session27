import { useParams } from "react-router-dom";

export default function PostDetail() {

    const posts=JSON.parse(localStorage.getItem("posts") || "[]");
    const param=useParams();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const post=posts.find((p:any) => String(p.id) === String(param.id));

  return (
    <div>
      <h2 className="font-bold text-3xl">{post.name}</h2>
      <br />
      <p>{post.content}</p>
    </div>
  )
}