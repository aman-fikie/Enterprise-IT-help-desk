import { Layout, Menu } from "antd";
import "./AppSidebar.css";
import {
  DashboardOutlined,
  CustomerServiceOutlined,
  UserOutlined,
  FolderOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { USER_ROLES } from "../../utils/constants";

const { Sider } = Layout;

export default function AppSidebar({ collapsed }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();

  const getNavItems = () => {
    const items = [
      {
        key: "/dashboard",
        icon: <DashboardOutlined />,
        label: "Dashboard",
      },
      {
        key: "/tickets",
        icon: <CustomerServiceOutlined />,
        label: "Tickets",
      },
    ];

    if (user?.role === USER_ROLES.ADMIN) {
      items.push(
        { key: "/users", icon: <UserOutlined />, label: "User Management" },
        { key: "/categories", icon: <FolderOutlined />, label: "Categories" },
      );
    }

    return items;
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={250}
      collapsedWidth={72}
      className="app-sidebar"
      style={{
        height: "100vh",
        position: "sticky",
        top: 0,
        left: 0,
        zIndex: 100,
        overflow: "auto",
      }}
    >
      {/* Brand Header */}
      <div
        style={{
          height: 68,
          padding: collapsed ? "0 0 0 0" : "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 12,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          transition: "all 0.2s ease",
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
            flexShrink: 0,
          }}
        >
          H
        </div>
        {!collapsed && (
          <div>
            <div style={{ color: "#ffffff", fontSize: 17, fontWeight: 700, letterSpacing: "-0.3px", lineHeight: 1.2 }}>
              HelpDesk
            </div>
            <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase" }}>
              Enterprise
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={getNavItems()}
        onClick={({ key }) => navigate(key)}
        style={{
          borderRight: 0,
          marginTop: 12,
          background: "transparent",
        }}
      />

      {/* Bottom User Section */}
      {!collapsed && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "16px 16px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(0,0,0,0.15)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "linear-gradient(135deg, #417ca3, #5a9bc4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: 13,
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {user?.name?.charAt(0) || "U"}
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {user?.name || "User"}
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, textTransform: "capitalize" }}>
                {user?.role || "role"}
              </div>
            </div>
          </div>
        </div>
      )}
    </Sider>
  );
}
