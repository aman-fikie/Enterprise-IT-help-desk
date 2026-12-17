import { useState } from "react";
import { Space, Typography, message, Breadcrumb } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import { useTickets } from "../../hooks/useTickets";
import { useAuth } from "../../hooks/useAuth";
import { useCategoryStore } from "../../store/categoryStore";
import TicketForm from "../../components/tickets/TicketForm";

const { Title, Text } = Typography;

export default function CreateTicketPage() {
  const [submitting, setSubmitting] = useState(false);
  const { createTicket } = useTickets();
  const { user } = useAuth();
  const { categories } = useCategoryStore();
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      const category = categories.find((c) => c.id === values.categoryId);
      await createTicket(
        { ...values, categoryName: category?.name || "General Support" },
        user,
      );
      message.success("Support ticket created successfully!");
      navigate("/tickets");
    } catch (err) {
      message.error(err.message || "Failed to submit support ticket.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Space
      direction="vertical"
      size="large"
      style={{ width: "100%", maxWidth: 800, margin: "0 auto" }}
    >
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: <Link to="/tickets">Tickets</Link> },
          { title: "Create Ticket" },
        ]}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <ArrowLeftOutlined
          style={{ fontSize: 18, cursor: "pointer", color: "#417ca3" }}
          onClick={() => navigate("/tickets")}
        />
        <div>
          <Title level={3} style={{ margin: 0 }}>Create Support Request</Title>
          <Text type="secondary">
            Provide details about your issue and our team will respond shortly.
          </Text>
        </div>
      </div>

      <TicketForm
        categories={categories}
        onSubmit={handleSubmit}
        loading={submitting}
        onCancel={() => navigate("/tickets")}
      />
    </Space>
  );
}
