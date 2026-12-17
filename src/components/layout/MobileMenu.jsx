import { Drawer, Menu } from "antd";
import "./MobileMenu.css";
import {
  DashboardOutlined,
  CustomerServiceOutlined,
  UserOutlined,
  FolderOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { USER_ROLES } from "../../utils/constants";

export default function MobileMenu({ open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();

  const handleMenuClick = (key) => {
    navigate(key);
    onClose();
  };

  const menuItems = [
    { key: "/dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
    { key: "/tickets", icon: <CustomerServiceOutlined />, label: "Tickets" },
  ];

  if (user?.role === USER_ROLES.ADMIN) {
    menuItems.push(
      { key: "/users", icon: <UserOutlined />, label: "User Management" },
      { key: "/categories", icon: <FolderOutlined />, label: "Categories" },
    );
  }

  return (
    <Drawer
      placement="left"
      onClose={onClose}
      open={open}
      width={280}
      className="mobile-nav-drawer"
      styles={{
        body: { padding: 0 },
        header: { display: "none" },
        mask: { background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" },
      }}
    >
      {/* Brand Header */}
      <div
        style={{
          padding: "20px 20px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: "linear-gradient(135deg, #417ca3, #5a9bc4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontWeight: 800,
            fontSize: 16,
            boxShadow: "0 2px 10px rgba(65, 124, 163, 0.4)",
          }}
        >
          H
        </div>
        <div>
          <div style={{ color: "#ffffff", fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>
            HelpDesk
          </div>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Enterprise
          </div>
        </div>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => handleMenuClick(key)}
        style={{ borderRight: 0, background: "transparent", marginTop: 8 }}
      />
    </Drawer>
  );
}
