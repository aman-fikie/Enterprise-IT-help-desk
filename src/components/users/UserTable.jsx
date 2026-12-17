import {
  Table,
  Button,
  Space,
  Avatar,
  Switch,
  Popconfirm,
  Tooltip,
  Typography,
  Tag,
} from "antd";
import { EditOutlined, DeleteOutlined, UserOutlined } from "@ant-design/icons";
import UserRoleBadge from "./UserRoleBadge";
import { formatDate } from "../../utils/formatDate";

const { Text } = Typography;

/**
 * Data table for system user management.
 * @param {Object} props
 * @param {Array} props.users - List of user objects
 * @param {boolean} props.loading - Loading state indicator
 * @param {Function} props.onEdit - Callback when clicking edit
 * @param {Function} props.onToggleStatus - Callback when switching active/inactive
 * @param {Function} props.onDelete - Callback when confirming deletion
 */
export default function UserTable({
  users = [],
  loading = false,
  onEdit,
  onToggleStatus,
  onDelete,
}) {
  const columns = [
    {
      title: "User Profile",
      dataIndex: "name",
      key: "name",
      render: (_, record) => (
        <Space size="middle">
          <Avatar
            src={record.avatar}
            icon={<UserOutlined />}
            style={{ backgroundColor: "#417ca3" }}
          >
            {!record.avatar && record.name
              ? record.name.charAt(0).toUpperCase()
              : null}
          </Avatar>
          <div>
            <Text strong style={{ display: "block" }}>
              {record.name}
            </Text>
            <Text type="secondary" style={{ fontSize: "12px" }}>
              {record.email}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: "System Role",
      dataIndex: "role",
      key: "role",
      width: 180,
      render: (role) => <UserRoleBadge role={role} />,
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      width: 130,
      render: (isActive, record) => (
        <Space>
          <Switch
            size="small"
            checked={isActive}
            onChange={(checked) =>
              onToggleStatus && onToggleStatus(record.id, checked)
            }
          />
          <Tag
            color={isActive ? "success" : "error"}
            style={{ borderRadius: 10 }}
          >
            {isActive ? "Active" : "Disabled"}
          </Tag>
        </Space>
      ),
    },
    {
      title: "Joined Date",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 140,
      render: (date) => (
        <Text style={{ fontSize: "12px" }}>{formatDate(date)}</Text>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 110,
      align: "right",
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Edit Profile">
            <Button
              type="text"
              icon={<EditOutlined style={{ color: "#417ca3" }} />}
              onClick={() => onEdit && onEdit(record)}
            />
          </Tooltip>

          <Popconfirm
            title="Delete User"
            description="Are you sure you want to remove this user?"
            onConfirm={() => onDelete && onDelete(record.id)}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Delete Account">
              <Button type="text" danger icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={users}
      rowKey="id"
      loading={loading}
      pagination={{ pageSize: 8, showSizeChanger: true }}
      style={{
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
    />
  );
}
