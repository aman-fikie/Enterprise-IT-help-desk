import { Tag } from "antd";
import {
  ClockCircleOutlined,
  SyncOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import { TICKET_STATUS } from "../../utils/constants";
import { STATUS_CONFIG } from "../../utils/statusUtils";

export default function StatusBadge({ status, showIcon = true }) {
  const config = STATUS_CONFIG[status] || {
    label: status || "Unknown",
    color: "default",
  };

  const getIcon = () => {
    if (!showIcon) return null;
    switch (status) {
      case TICKET_STATUS.OPEN:
        return <ClockCircleOutlined />;
      case TICKET_STATUS.IN_PROGRESS:
        return <SyncOutlined spin />;
      case TICKET_STATUS.RESOLVED:
        return <CheckCircleOutlined />;
      case TICKET_STATUS.CLOSED:
        return <CloseCircleOutlined />;
      default:
        return null;
    }
  };

  return (
    <Tag
      color={config.color}
      icon={getIcon()}
      style={{ borderRadius: 12, padding: "0 10px" }}
    >
      {config.label}
    </Tag>
  );
}
