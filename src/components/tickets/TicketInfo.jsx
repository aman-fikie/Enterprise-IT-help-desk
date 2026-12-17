import { Card, Descriptions, Typography, Space, Divider } from "antd";
import StatusBadge from "../common/StatusBadge";
import PriorityBadge from "../common/PriorityBadge";
import { formatDate } from "../../utils/formatDate";

const { Title, Paragraph } = Typography;

export default function TicketInfo({ ticket }) {
  if (!ticket) return null;

  return (
    <Card style={{ borderRadius: 12, marginBottom: 24 }}>
      <Space direction="vertical" style={{ width: "100%" }} size="middle">
        <div>
          <Space align="center" style={{ marginBottom: 8 }}>
            <Title level={4} style={{ margin: 0 }}>
              #{ticket.id} - {ticket.title}
            </Title>
          </Space>
          <Space>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </Space>
        </div>

        <Divider style={{ margin: "12px 0" }} />

        <Paragraph style={{ fontSize: "15px", whiteSpace: "pre-line" }}>
          {ticket.description}
        </Paragraph>

        <Descriptions column={{ xs: 1, sm: 2, md: 3 }} size="small" bordered>
          <Descriptions.Item label="Customer">
            {ticket.customerName || "N/A"}
          </Descriptions.Item>
          <Descriptions.Item label="Category">
            {ticket.categoryName || "General"}
          </Descriptions.Item>
          <Descriptions.Item label="Assigned Agent">
            {ticket.agentName || "Unassigned"}
          </Descriptions.Item>
          <Descriptions.Item label="Created">
            {formatDate(ticket.createdAt)}
          </Descriptions.Item>
          <Descriptions.Item label="Last Updated">
            {formatDate(ticket.updatedAt)}
          </Descriptions.Item>
        </Descriptions>
      </Space>
    </Card>
  );
}
