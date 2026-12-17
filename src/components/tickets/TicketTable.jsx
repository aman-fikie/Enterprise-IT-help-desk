import { Table, Button, Typography, Tooltip } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";
import PriorityBadge from "../common/PriorityBadge";
import { formatDate } from "../../utils/formatDate";

const { Text } = Typography;

export default function TicketTable({ tickets = [], loading = false }) {
  const navigate = useNavigate();

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
      render: (id) => <Text strong>#{id}</Text>,
    },
    {
      title: "Subject / Title",
      dataIndex: "title",
      key: "title",
      render: (title, record) => (
        <div>
          <Text
            strong
            className="ticket-link"
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/tickets/${record.id}`)}
          >
            {title}
          </Text>
          <div style={{ fontSize: "12px" }} className="ticket-submitter">
            Category: {record.categoryName || "General"}
          </div>
        </div>
      ),
    },
    {
      title: "Customer",
      dataIndex: "customerName",
      key: "customerName",
      width: 160,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 140,
      render: (status) => <StatusBadge status={status} />,
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      width: 120,
      render: (priority) => <PriorityBadge priority={priority} />,
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 140,
      render: (date) => (
        <Text style={{ fontSize: "12px" }}>{formatDate(date)}</Text>
      ),
    },
    {
      title: "Action",
      key: "action",
      width: 80,
      render: (_, record) => (
        <Tooltip title="View Details">
          <Button
            type="text"
            icon={<EyeOutlined style={{ color: "#417ca3" }} />}
            onClick={() => navigate(`/tickets/${record.id}`)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={tickets}
      rowKey="id"
      loading={loading}
      pagination={{ pageSize: 10, showSizeChanger: true }}
      style={{ borderRadius: 12, overflow: "hidden" }}
    />
  );
}
