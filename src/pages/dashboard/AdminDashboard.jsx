import { Row, Col, Space, Typography } from "antd";
import {
  CustomerServiceOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  AlertOutlined,
} from "@ant-design/icons";
import { useTickets, useAuth } from "../../hooks";
import { useCategoryStore } from "../../store/categoryStore";
import { TICKET_STATUS, TICKET_PRIORITY } from "../../utils";
import StatCard from "../../components/dashboard/StatCard";
import RecentTickets from "../../components/dashboard/RecentTickets";
import TicketSummary from "../../components/dashboard/TicketSummary";
import CategoryOverview from "../../components/dashboard/CategoryOverview";

const { Title, Text } = Typography;

export default function AdminDashboard() {
  const { tickets } = useTickets();
  const { user } = useAuth();
  const { categories } = useCategoryStore();

  const total = tickets.length;
  const openCount = tickets.filter((t) => t.status === TICKET_STATUS.OPEN).length;
  const inProgressCount = tickets.filter((t) => t.status === TICKET_STATUS.IN_PROGRESS).length;
  const resolvedCount = tickets.filter(
    (t) => t.status === TICKET_STATUS.RESOLVED || t.status === TICKET_STATUS.CLOSED,
  ).length;
  const urgentCount = tickets.filter((t) => t.priority === TICKET_PRIORITY.URGENT).length;

  const categoryData = categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    count: tickets.filter((t) => t.categoryId === cat.id).length,
  }));

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <div>
        <Title level={3} style={{ margin: 0 }}>System Overview</Title>
        <Text type="secondary">
          Welcome back, {user?.name}. Here is what's happening across support operations today.
        </Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard title="Total Tickets" value={total} icon={<CustomerServiceOutlined />} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Open & In Progress"
            value={openCount + inProgressCount}
            icon={<ClockCircleOutlined />}
            iconBgColor="rgba(250, 140, 22, 0.12)"
            iconColor="#fa8c16"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Resolved"
            value={resolvedCount}
            icon={<CheckCircleOutlined />}
            iconBgColor="rgba(82, 196, 26, 0.12)"
            iconColor="#52c41a"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Urgent Attention"
            value={urgentCount}
            icon={<AlertOutlined />}
            iconBgColor="rgba(255, 77, 79, 0.12)"
            iconColor="#ff4d4f"
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <RecentTickets tickets={[...tickets].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))} />
        </Col>
        <Col xs={24} lg={8}>
          <CategoryOverview categories={categoryData} />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <TicketSummary
            summaryData={{
              open: openCount,
              inProgress: inProgressCount,
              resolved: tickets.filter((t) => t.status === TICKET_STATUS.RESOLVED).length,
              closed: tickets.filter((t) => t.status === TICKET_STATUS.CLOSED).length,
              total,
            }}
          />
        </Col>
      </Row>
    </Space>
  );
}
