import { Card, Flex, Typography, Tag } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import "./StatCard.css";

const { Text, Title } = Typography;

export default function StatCard({
  title,
  value,
  prefix,
  suffix,
  icon,
  iconBgColor = "rgba(65, 124, 163, 0.1)",
  iconColor = "#417ca3",
  trend,
  trendLabel = "vs last week",
}) {
  const isPositive = trend > 0;

  return (
    <Card
      className="stat-card-accent"
      size="small"
      style={{
        borderRadius: 14,
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
      hoverable
    >
      <Flex justify="space-between" align="flex-start">
        <div style={{ flex: 1 }}>
          <Text
            type="secondary"
            style={{
              fontSize: "12px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.3px",
            }}
          >
            {title}
          </Text>
          <Title
            level={2}
            style={{
              margin: "8px 0 4px 0",
              fontWeight: 700,
              letterSpacing: "-0.5px",
              lineHeight: 1.1,
            }}
          >
            {prefix}
            {value}
            {suffix}
          </Title>
          {trend !== undefined && (
            <Flex align="center" gap={4}>
              <Tag
                color={isPositive ? "success" : "error"}
                style={{
                  borderRadius: 10,
                  margin: 0,
                  padding: "0 7px",
                  fontWeight: 600,
                  fontSize: 11,
                  lineHeight: "20px",
                }}
              >
                {isPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                {Math.abs(trend)}%
              </Tag>
              <Text type="secondary" style={{ fontSize: "11px" }}>
                {trendLabel}
              </Text>
            </Flex>
          )}
        </div>

        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 14,
            background: iconBgColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: iconColor,
            fontSize: 22,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      </Flex>
    </Card>
  );
}
