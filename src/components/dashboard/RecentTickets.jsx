import { Card, Table, Button, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "./RecentTickets.css";
import StatusBadge from "../common/StatusBadge";
import PriorityBadge from "../common/PriorityBadge";
import { formatDate } from "../../utils/formatDate";

const { Text } = Typography;

export default function RecentTickets({ tickets = [], loading = false }) {
  const navigate = useNavigate();

  const columns = [
    {
      title: "Ticket",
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
            #{record.id} - {title}
          </Text>
          <div style={{ fontSize: "12px" }} className="ticket-submitter">
            Submitted by {record.customerName || "Customer"}
          </div>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 130,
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
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 130,
      render: (date) => (
        <Text style={{ fontSize: "12px" }}>{formatDate(date)}</Text>
      ),
    },
  ];

  return (
    <Card
      title="Recently Updated Tickets"
      style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
      extra={
        <Button
          type="link"
          onClick={() => navigate("/tickets")}
          style={{ padding: 0, fontWeight: 600, color: "#417ca3" }}
        >
          View All <ArrowRightOutlined />
        </Button>
      }
    >
      <Table
        columns={columns}
        dataSource={tickets.slice(0, 5)}
        rowKey="id"
        loading={loading}
        pagination={false}
        size="middle"
      />
    </Card>
  );
}
