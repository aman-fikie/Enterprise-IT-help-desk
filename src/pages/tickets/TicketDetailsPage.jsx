import { Space, Typography, Button, Breadcrumb, message } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTickets } from "../../hooks/useTickets";
import { useAuth } from "../../hooks/useAuth";
import { useTicketStore } from "../../store/ticketStore";
import TicketInfo from "../../components/tickets/TicketInfo";
import TicketStatusControl from "../../components/tickets/TicketStatusControl";
import ReplyList from "../../components/tickets/ReplyList";
import ReplyForm from "../../components/tickets/ReplyForm";

const { Title, Text } = Typography;

export default function TicketDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, updateTicketStatus, addReply } = useTickets();
  const { user } = useAuth();
  const repliesMap = useTicketStore((state) => state.replies);

  const ticket = tickets.find((t) => t.id.toString() === id);
  const ticketReplies = ticket ? (repliesMap[ticket.id] || []) : [];

  if (!ticket) {
    return (
      <Space direction="vertical" align="center" style={{ width: "100%", padding: 60 }}>
        <Title level={4}>Ticket Not Found</Title>
        <Text type="secondary">
          The support request you are looking for does not exist.
        </Text>
        <Button type="primary" onClick={() => navigate("/tickets")}>
          Return to Tickets
        </Button>
      </Space>
    );
  }

  const handleStatusChange = async (newStatus) => {
    try {
      await updateTicketStatus(ticket.id, newStatus);
    } catch {
      message.error("Failed to update status");
    }
  };

  const handleReply = async (content) => {
    try {
      addReply(ticket.id, { content }, user);
      message.success("Reply posted.");
    } catch {
      message.error("Failed to post reply.");
    }
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: <Link to="/tickets">Tickets</Link> },
          { title: `Ticket #${ticket.id}` },
        ]}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/tickets")}
        />
        <Title level={3} style={{ margin: 0 }}>
          Ticket Details
        </Title>
      </div>

      <TicketStatusControl
        ticket={ticket}
        userRole={user?.role}
        onStatusChange={handleStatusChange}
      />

      <TicketInfo ticket={ticket} />

      <ReplyList replies={ticketReplies} />

      <ReplyForm onSubmit={handleReply} />
    </Space>
  );
}
