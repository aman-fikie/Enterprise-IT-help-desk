import { Card, Progress, Flex, Typography } from "antd";

const { Text } = Typography;

export default function CategoryOverview({ categories = [] }) {
  // Brand color palette starting with #417ca3
  const brandColors = ["#417ca3", "#13c2c2", "#722ed1", "#fa8c16", "#eb2f96"];

  const maxCount = Math.max(...categories.map((c) => c.count || 0), 1);

  return (
    <Card
      title="Tickets by Category"
      style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {categories.length === 0 ? (
          <Text
            type="secondary"
            style={{ textAlign: "center", padding: "16px 0" }}
          >
            No category data available
          </Text>
        ) : (
          categories.map((cat, index) => {
            const color = brandColors[index % brandColors.length];
            const percent = Math.round(((cat.count || 0) / maxCount) * 100);

            return (
              <div key={cat.id || index}>
                <Flex
                  justify="space-between"
                  align="center"
                  style={{ marginBottom: 4 }}
                >
                  <Text strong style={{ fontSize: "13px" }}>
                    {cat.name}
                  </Text>
                  <Text type="secondary" style={{ fontSize: "12px" }}>
                    {cat.count || 0} tickets
                  </Text>
                </Flex>
                <Progress
                  percent={percent}
                  strokeColor={color}
                  size="small"
                  showInfo={false}
                />
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
