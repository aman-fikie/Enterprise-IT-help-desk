import { Card, Select, Space, Typography, message } from "antd";
import { TICKET_STATUS, USER_ROLES } from "../../utils/constants";
import "./TicketStatusControl.css";

const { Text } = Typography;

export default function TicketStatusControl({
  ticket,
  userRole,
  onStatusChange,
}) {
  // Hide for Customer users
  if (userRole === USER_ROLES.CUSTOMER) {
    return null;
  }

  const handleStatusSelect = (newStatus) => {
    onStatusChange(newStatus);
    message.success(`Status updated to ${newStatus}`);
  };

  return (
    <Card
      size="small"
      className="ticket-status-control"
    >
      <Space justify="space-between" align="center" style={{ width: "100%" }}>
        <Text strong className="ticket-status-control-label">
          Agent Controls: Update Ticket Status
        </Text>
        <Select
          value={ticket?.status}
          onChange={handleStatusSelect}
          style={{ width: 160 }}
          options={[
            { label: "Open", value: TICKET_STATUS.OPEN },
            { label: "In Progress", value: TICKET_STATUS.IN_PROGRESS },
            { label: "Resolved", value: TICKET_STATUS.RESOLVED },
            { label: "Closed", value: TICKET_STATUS.CLOSED },
          ]}
        />
      </Space>
    </Card>
  );
}
