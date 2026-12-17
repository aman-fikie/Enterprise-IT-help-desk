import { Row, Col, Space, Typography, Button } from "antd";
import {
  PlusOutlined,
  CustomerServiceOutlined,
  SyncOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useTickets, useAuth } from "../../hooks";
import { TICKET_STATUS } from "../../utils";
import StatCard from "../../components/dashboard/StatCard";
import RecentTickets from "../../components/dashboard/RecentTickets";

const { Title, Text } = Typography;

export default function CustomerDashboard() {
  const { tickets } = useTickets();
  const { user } = useAuth();
  const navigate = useNavigate();

  const myTickets = tickets.filter((t) => t.customerId === user?.id);
  const activeCount = myTickets.filter(
    (t) => t.status === TICKET_STATUS.OPEN || t.status === TICKET_STATUS.IN_PROGRESS,
  ).length;
  const resolvedCount = myTickets.filter(
    (t) => t.status === TICKET_STATUS.RESOLVED || t.status === TICKET_STATUS.CLOSED,
  ).length;

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>Customer Support Portal</Title>
          <Text type="secondary">
            Welcome, {user?.name}. Track your open support requests or raise a new ticket.
          </Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => navigate("/tickets/create")}
        >
          Submit New Ticket
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <StatCard
            title="Total Submitted"
            value={myTickets.length}
            icon={<CustomerServiceOutlined />}
          />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard
            title="Active Tickets"
            value={activeCount}
            icon={<SyncOutlined spin={activeCount > 0} />}
            iconBgColor="rgba(24, 144, 255, 0.12)"
            iconColor="#1890ff"
          />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard
            title="Resolved Tickets"
            value={resolvedCount}
            icon={<CheckCircleOutlined />}
            iconBgColor="rgba(82, 196, 26, 0.12)"
            iconColor="#52c41a"
          />
        </Col>
      </Row>

      <RecentTickets tickets={myTickets} />
    </Space>
  );
}
