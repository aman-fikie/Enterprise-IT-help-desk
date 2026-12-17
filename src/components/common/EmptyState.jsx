import { Empty, Button, Flex } from "antd";

export default function EmptyState({
  title = "No Data Available",
  description = "There are no records to display at the moment.",
  actionLabel,
  onAction,
  icon,
}) {
  return (
    <Flex
      align="center"
      justify="center"
      style={{ padding: "32px 16px", width: "100%" }}
    >
      <Empty
        image={icon || Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <div>
            <div
              style={{ fontWeight: 600, fontSize: "15px", marginBottom: "4px" }}
            >
              {title}
            </div>
            <div style={{ fontSize: "13px" }}>
              {description}
            </div>
          </div>
        }
      >
        {actionLabel && onAction && (
          <Button type="primary" onClick={onAction} style={{ marginTop: 8 }}>
            {actionLabel}
          </Button>
        )}
      </Empty>
    </Flex>
  );
}
