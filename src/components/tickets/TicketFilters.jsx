import { Card, Flex, Select, Space } from "antd";
import SearchInput from "../common/SearchInput";
import { TICKET_STATUS, TICKET_PRIORITY } from "../../utils/constants";

export default function TicketFilters({
  filters,
  onFilterChange,
  categories = [],
}) {
  return (
    <Card size="small" style={{ marginBottom: 16, borderRadius: 12 }}>
      <Flex wrap="wrap" gap="middle" justify="space-between" align="center">
        <SearchInput
          placeholder="Search by ID, title, or customer..."
          value={filters.search}
          onChange={(val) => onFilterChange({ ...filters, search: val })}
          style={{ width: 300 }}
        />

        <Space wrap>
          <Select
            placeholder="Status"
            allowClear
            value={filters.status || undefined}
            onChange={(val) =>
              onFilterChange({ ...filters, status: val || "" })
            }
            style={{ width: 140 }}
            options={[
              { label: "Open", value: TICKET_STATUS.OPEN },
              { label: "In Progress", value: TICKET_STATUS.IN_PROGRESS },
              { label: "Resolved", value: TICKET_STATUS.RESOLVED },
              { label: "Closed", value: TICKET_STATUS.CLOSED },
            ]}
          />

          <Select
            placeholder="Priority"
            allowClear
            value={filters.priority || undefined}
            onChange={(val) =>
              onFilterChange({ ...filters, priority: val || "" })
            }
            style={{ width: 140 }}
            options={[
              { label: "Low", value: TICKET_PRIORITY.LOW },
              { label: "Medium", value: TICKET_PRIORITY.MEDIUM },
              { label: "High", value: TICKET_PRIORITY.HIGH },
              { label: "Urgent", value: TICKET_PRIORITY.URGENT },
            ]}
          />

          <Select
            placeholder="Category"
            allowClear
            value={filters.categoryId || undefined}
            onChange={(val) =>
              onFilterChange({ ...filters, categoryId: val || "" })
            }
            style={{ width: 160 }}
            options={categories.map((c) => ({ label: c.name, value: c.id }))}
          />
        </Space>
      </Flex>
    </Card>
  );
}
