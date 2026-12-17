import { Tag, Space } from "antd";
import {
  SafetyCertificateOutlined,
  UserOutlined,
  IdcardOutlined,
} from "@ant-design/icons";
import { USER_ROLES } from "../../utils/constants";

/**
 * Renders a role tag with custom brand colors and icons.
 * @param {Object} props
 * @param {string} props.role - User role identifier (ADMIN, AGENT, CUSTOMER)
 */
export default function UserRoleBadge({ role }) {
  const getRoleConfig = (roleType) => {
    switch (roleType) {
      case USER_ROLES.ADMIN:
        return {
          color: "purple",
          icon: <SafetyCertificateOutlined />,
          label: "Admin",
          style: { fontWeight: 600, border: "1px solid #d3ade6" },
        };
      case USER_ROLES.AGENT:
        return {
          color: "processing", // Ant design light blue
          icon: <IdcardOutlined />,
          label: "Support Agent",
          style: { color: "#417ca3", borderColor: "#91caff", fontWeight: 500 },
        };
      case USER_ROLES.CUSTOMER:
      default:
        return {
          color: "default",
          icon: <UserOutlined />,
          label: "Customer",
          style: { fontWeight: 400 },
        };
    }
  };

  const config = getRoleConfig(role);

  return (
    <Tag
      color={config.color}
      style={{ borderRadius: "12px", padding: "2px 10px", ...config.style }}
    >
      <Space size={4}>
        {config.icon}
        <span>{config.label}</span>
      </Space>
    </Tag>
  );
}
