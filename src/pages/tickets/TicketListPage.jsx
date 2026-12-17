import { Space, Typography, Button, Breadcrumb } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import { useTickets } from "../../hooks/useTickets";
import { useAuth } from "../../hooks/useAuth";
import { useCategoryStore } from "../../store/categoryStore";
import TicketFilters from "../../components/tickets/TicketFilters";
import TicketTable from "../../components/tickets/TicketTable";

const { Title, Text } = Typography;

export default function TicketListPage() {
  const { tickets, loading, filters, setFilters } = useTickets();
  const { user } = useAuth();
  const { categories } = useCategoryStore();
  const navigate = useNavigate();

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: "Tickets" },
        ]}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>Support Tickets</Title>
          <Text type="secondary">
            View, manage, and track progress on all technical support requests
          </Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => navigate("/tickets/create")}
        >
          Create New Ticket
        </Button>
      </div>

      <TicketFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        categories={categories}
      />

      <TicketTable tickets={tickets} loading={loading} />
    </Space>
  );
}
