import { Popconfirm } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

export default function ConfirmAction({
  title = "Are you sure?",
  description = "This action cannot be undone.",
  onConfirm,
  okText = "Yes",
  cancelText = "No",
  okType = "danger",
  children,
}) {
  return (
    <Popconfirm
      title={title}
      description={description}
      onConfirm={onConfirm}
      okText={okText}
      cancelText={cancelText}
      okButtonProps={{ danger: okType === "danger" }}
      icon={<QuestionCircleOutlined style={{ color: "red" }} />}
    >
      {children}
    </Popconfirm>
  );
}
