import React from "react";
import { UserOutlined } from "@ant-design/icons";
import { Layout, Menu, theme } from "antd";
import { Outlet, useNavigate } from "react-router-dom";

const { Content, Sider } = Layout;

const items = [UserOutlined].map((_icon, index) => ({
  key: String(index + 1),
  label: `Posts`,
}));

const BlogLayout: React.FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const navigate=useNavigate();
  return (
    <Layout className="h-[100vh]">
      <Sider breakpoint="lg" collapsedWidth="0">
        <div className="demo-logo-vertical" />
        <h1 className="font-bold text-2xl p-3 text-white">📝 My Blog</h1>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={items}
          onClick={()=>navigate('/blog/posts')}
        />
      </Sider>
      <Layout>
        <Content>
          <div
            style={{
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
            className="h-[100%]"
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default BlogLayout;