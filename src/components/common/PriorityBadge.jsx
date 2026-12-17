import { Tag, Badge } from "antd";
import { AlertOutlined } from "@ant-design/icons";
import { TICKET_PRIORITY } from "../../utils/constants";
import { PRIORITY_CONFIG } from "../../utils/priorityUtils";

export default function PriorityBadge({ priority, useTag = true }) {
  const config = PRIORITY_CONFIG[priority] || {
    label: priority || "Medium",
    color: "blue",
  };

  if (!useTag) {
    return <Badge color={config.color} text={config.label} />;
  }

  return (
    <Tag
      color={config.color}
      style={{ fontWeight: priority === TICKET_PRIORITY.URGENT ? 600 : 400 }}
    >
      {priority === TICKET_PRIORITY.URGENT && (
        <AlertOutlined style={{ marginRight: 4 }} />
      )}
      {config.label}
    </Tag>
  );
}
