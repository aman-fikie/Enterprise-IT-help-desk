import { Row, Col, Space, Typography } from "antd";
import {
  InboxOutlined,
  ClockCircleOutlined,
  CheckSquareOutlined,
} from "@ant-design/icons";
import { useTickets, useAuth } from "../../hooks";
import { TICKET_STATUS } from "../../utils";
import StatCard from "../../components/dashboard/StatCard";
import RecentTickets from "../../components/dashboard/RecentTickets";

const { Title, Text } = Typography;

export default function AgentDashboard() {
  const { tickets } = useTickets();
  const { user } = useAuth();

  const assignedTickets = tickets.filter((t) => t.assignedAgentId === user?.id);
  const pendingCount = assignedTickets.filter(
    (t) => t.status === TICKET_STATUS.OPEN || t.status === TICKET_STATUS.IN_PROGRESS,
  ).length;
  const resolvedCount = assignedTickets.filter(
    (t) => t.status === TICKET_STATUS.RESOLVED,
  ).length;

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <div>
        <Title level={3} style={{ margin: 0 }}>Agent Workspace</Title>
        <Text type="secondary">
          Hello {user?.name}, here is your current active queue.
        </Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <StatCard
            title="Assigned to Me"
            value={assignedTickets.length}
            icon={<InboxOutlined />}
          />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard
            title="Pending Action"
            value={pendingCount}
            icon={<ClockCircleOutlined />}
            iconBgColor="rgba(250, 140, 22, 0.12)"
            iconColor="#fa8c16"
          />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard
            title="Resolved by Me"
            value={resolvedCount}
            icon={<CheckSquareOutlined />}
            iconBgColor="rgba(82, 196, 26, 0.12)"
            iconColor="#52c41a"
          />
        </Col>
      </Row>

      <RecentTickets tickets={assignedTickets} />
    </Space>
  );
}
