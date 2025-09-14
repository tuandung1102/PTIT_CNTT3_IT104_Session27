import { Card } from "antd";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop Dell XPS 13",
      price: 35000000,
      description: "Laptop cao cấp với thiết kế mỏng nhẹ.",
    },
    {
      id: 2,
      name: "iPhone 14 Pro",
      price: 30000000,
      description: "Iphone cao cấp với thiết kế mỏng nhẹ.",
    },
    {
      id: 3,
      name: "Samsung Galaxy S22",
      price: 25000000,
      description: "Samsung cao cấp với thiết kế mỏng nhẹ.",
    },
    {
      id: 4,
      name: "Tai nghe Sony WH-1000XM4",
      price: 7000000,
      description: "Tai nghe cao cấp với thiết kế mỏng nhẹ.",
    },
    {
      id: 5,
      name: "Apple Watch Series 8",
      price: 12000000,
      description: "Apple Watch cao cấp với thiết kế mỏng nhẹ.",
    },
  ];

  const navigate = useNavigate();
  localStorage.setItem("products", JSON.stringify(products));

  const handleSubmit = (id: number) => {
    navigate(`/productlist/${id}`);
  };

  return (
    <div>
      <header className="text-white bg-[#007bff] text-center h-[120px] align-middle">
        <br />
        <h1 className="font-bold text-4xl ">Trang Chi Tiết Sản Phẩm</h1>
        <br />
        <p className="text-[20px]">Danh sách sản phẩm</p>
      </header>
      <main>
        <h2 className="font-bold text-3xl p-3">Danh sách sản phẩm</h2>
        <div className="flex gap-3">
          {products.map((p) => (
            <Card
              title={p.name}
              variant="borderless"
              style={{ width: 300 }}
              key={p.id}
            >
              <p>Giá: {p.price} VND</p>
              <br />
              <button
                className="text-[#1064ff]"
                onClick={() => handleSubmit(p.id)}
              >
                Xem chi tiet
              </button>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}