import { Card } from "antd";
import { Link, useParams } from "react-router-dom";

export default function ProductDetail() {
  const products = JSON.parse(localStorage.getItem("products") || "[]");
  const param = useParams();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const product = products.find((p: any) => String(p.id) === String(param.id));
  if (!product) {
    return `Sản phẩm không tồn tại.`;
  }
  return (
    <div>
      <header className="text-white bg-[#007bff] text-center h-[120px] align-middle">
        <br />
        <h1 className="font-bold text-4xl ">Trang Chi Tiết Sản Phẩm</h1>
        <br />
        <p className="text-[20px]">Danh sách sản phẩm</p>
      </header>
      <main>
        <h2 className="font-bold text-3xl p-3">Chi tiết sản phẩm</h2>
        <div className="flex gap-3">
          <Card
            title={product.name}
            variant="borderless"
            style={{ width: 300 }}
          >
            <p>Giá: {product.price} VND</p>
            <br />
            <p>Mô tả: {product.description}</p>
            <br />
            <Link to="/productlist" className="text-[#96d0fb]">
              Quay lại danh sách sản phẩm
            </Link>
          </Card>
        </div>
      </main>
    </div>
  );
}