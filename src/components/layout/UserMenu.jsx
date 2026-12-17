import { Dropdown, Avatar, Space, Typography, Tag } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  SafetyCertificateOutlined,
  CrownOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { USER_ROLES } from "../../utils/constants";

const { Text } = Typography;

export default function UserMenu() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getRoleTag = (role) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return (
          <Tag color="purple" icon={<CrownOutlined />} style={{ borderRadius: 6, margin: 0, fontSize: 11 }}>
            Admin
          </Tag>
        );
      case USER_ROLES.AGENT:
        return (
          <Tag color="blue" icon={<SafetyCertificateOutlined />} style={{ borderRadius: 6, margin: 0, fontSize: 11 }}>
            Agent
          </Tag>
        );
      default:
        return <Tag color="default" style={{ borderRadius: 6, margin: 0, fontSize: 11 }}>Customer</Tag>;
    }
  };

  const menuItems = [
    {
      key: "user-header",
      disabled: true,
      label: (
        <div style={{ padding: "6px 4px" }}>
          <Text strong style={{ display: "block", fontSize: 14 }}>
            {user?.name || "User"}
          </Text>
          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 6 }}>
            {user?.email}
          </Text>
          {getRoleTag(user?.role)}
        </div>
      ),
    },
    { type: "divider" },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Profile Settings",
      onClick: () => navigate("/settings"),
    },
    { type: "divider" },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Sign Out",
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Dropdown
      menu={{ items: menuItems }}
      trigger={["click"]}
      placement="bottomRight"
      popupRender={(menu) => (
        <div
          style={{
            borderRadius: 14,
            overflow: "hidden",
            boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
            border: "1px solid rgba(0,0,0,0.04)",
          }}
        >
          {menu}
        </div>
      )}
    >
      <Space
        align="center"
        wrap={false}
        style={{ cursor: "pointer", padding: "4px 6px", borderRadius: 10, transition: "background 0.2s", lineHeight: "normal" }}
      >
        <Avatar
          src={user?.avatar}
          icon={<UserOutlined />}
          size={34}
          style={{
            background: "linear-gradient(135deg, #417ca3, #2d6a8f)",
            boxShadow: "0 2px 6px rgba(65, 124, 163, 0.3)",
          }}
        />
        <div className="app-header-username" style={{ lineHeight: 1.2, whiteSpace: "nowrap" }}>
          <Text strong style={{ fontSize: 13, display: "block" }}>
            {user?.name || "User"}
          </Text>
          <Text type="secondary" style={{ fontSize: 11, textTransform: "capitalize" }}>
            {user?.role}
          </Text>
        </div>
      </Space>
    </Dropdown>
  );
}
