import { useSelector, useDispatch } from "react-redux";
import { toggleMenu } from "./menuSlice";
import {
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  BarChartOutlined,
  FileOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { Menu } from "antd";
import type { RootState } from "../../store/store";

function MenuSidebar() {
  const collapsed = useSelector((state: RootState) => state.menu.collapsed);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        width: collapsed ? "80px" : "200px",
        height: "100vh",
        background: "#001529",
        color: "#fff",
      }}
    >
      <Menu
        mode="inline"
        theme="dark"
        inlineCollapsed={collapsed}
        style={{ height: "100%" }}
        items={[
          { key: "1", icon: <DashboardOutlined />, label: "Bảng điều khiển" },
          { key: "2", icon: <UserOutlined />, label: "Tài khoản" },
          { key: "3", icon: <DollarOutlined />, label: "Tài sản" },
          { key: "4", icon: <BarChartOutlined />, label: "Thống kê" },
          { key: "5", icon: <FileOutlined />, label: "Tài liệu" },
          {
            key: "6",
            icon: collapsed ? <RightOutlined /> : <LeftOutlined />,
            label: collapsed ? "" : "Thu gọn",
            onClick: () => dispatch(toggleMenu()),
          },
        ]}
      />
    </div>
  );
}

export default MenuSidebar;
