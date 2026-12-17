import { Card, Progress, Flex, Typography, Row, Col } from "antd";
import "./TicketSummary.css";
import {
  ClockCircleOutlined,
  SyncOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";

const { Text, Title } = Typography;

export default function TicketSummary({ summaryData = {} }) {
  const {
    open = 0,
    inProgress = 0,
    resolved = 0,
    closed = 0,
    total = 1,
  } = summaryData;

  const calculatePercent = (val) => Math.round((val / (total || 1)) * 100);

  const statuses = [
    {
      key: "Open",
      title: "Open Tickets",
      count: open,
      color: "#faad14",
      icon: <ClockCircleOutlined style={{ color: "#faad14" }} />,
    },
    {
      key: "In Progress",
      title: "In Progress",
      count: inProgress,
      color: "#417ca3",
      icon: <SyncOutlined spin style={{ color: "#417ca3" }} />,
    },
    {
      key: "Resolved",
      title: "Resolved",
      count: resolved,
      color: "#52c41a",
      icon: <CheckCircleOutlined style={{ color: "#52c41a" }} />,
    },
    {
      key: "Closed",
      title: "Closed",
      count: closed,
      color: "#8c8c8c",
      icon: <CloseCircleOutlined style={{ color: "#8c8c8c" }} />,
    },
  ];

  return (
    <Card
      title="Ticket Status Breakdown"
      style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
    >
      <Row gutter={[16, 16]}>
        {statuses.map((item) => (
          <Col span={12} key={item.key}>
            <div className="ticket-status-cell">
              <Flex
                justify="space-between"
                align="center"
                style={{ marginBottom: 6 }}
              >
                <Flex align="center" gap={8}>
                  {item.icon}
                  <Text strong style={{ fontSize: "13px" }}>
                    {item.title}
                  </Text>
                </Flex>
                <Title level={5} style={{ margin: 0, color: item.color }}>
                  {item.count}
                </Title>
              </Flex>
              <Progress
                percent={calculatePercent(item.count)}
                strokeColor={item.color}
                size="small"
                showInfo={false}
              />
              <Text
                type="secondary"
                style={{ fontSize: "11px", display: "block", marginTop: 4 }}
              >
                {calculatePercent(item.count)}% of total queue
              </Text>
            </div>
          </Col>
        ))}
      </Row>
    </Card>
  );
}
