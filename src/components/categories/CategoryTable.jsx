import {
  Table,
  Button,
  Space,
  Tag,
  Popconfirm,
  Tooltip,
  Typography,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  FolderOutlined,
} from "@ant-design/icons";
import { formatDate } from "../../utils/formatDate";

const { Text } = Typography;

/**
 * Table component displaying support categories and management actions.
 * @param {Object} props
 * @param {Array} props.categories - Array of category objects
 * @param {boolean} props.loading - Table loading state
 * @param {Function} props.onEdit - Callback when clicking Edit
 * @param {Function} props.onDelete - Callback when confirming deletion
 */
export default function CategoryTable({
  categories = [],
  loading = false,
  onEdit,
  onDelete,
}) {
  const columns = [
    {
      title: "Category Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <Space>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 6,
              background: "rgba(65, 124, 163, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#417ca3",
            }}
          >
            <FolderOutlined />
          </div>
          <div>
            <Text strong style={{ display: "block" }}>
              {text}
            </Text>
            {record.description && (
              <Text type="secondary" style={{ fontSize: "12px" }}>
                {record.description}
              </Text>
            )}
          </div>
        </Space>
      ),
    },
    {
      title: "Ticket Count",
      dataIndex: "ticketCount",
      key: "ticketCount",
      width: 140,
      render: (count = 0) => (
        <Tag
          color="blue"
          style={{ borderRadius: 10, padding: "0 10px", fontWeight: 600 }}
        >
          {count} tickets
        </Tag>
      ),
    },
    {
      title: "Created Date",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 150,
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
          <Tooltip title="Edit Category">
            <Button
              type="text"
              icon={<EditOutlined style={{ color: "#417ca3" }} />}
              onClick={() => onEdit && onEdit(record)}
            />
          </Tooltip>

          <Popconfirm
            title="Delete Category"
            description="Are you sure? Tickets in this category will be unassigned."
            onConfirm={() => onDelete && onDelete(record.id)}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Delete Category">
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
      dataSource={categories}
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
