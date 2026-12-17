import { Avatar, Flex, Typography, Tag } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { formatDate } from "../../utils/formatDate";
import { USER_ROLES } from "../../utils/constants";
import "./ReplyItem.css";

const { Text, Paragraph } = Typography;

export default function ReplyItem({ reply }) {
  const isStaff =
    reply.userRole === USER_ROLES.AGENT || reply.userRole === USER_ROLES.ADMIN;

  return (
    <div
      className={`reply-item ${isStaff ? "reply-item--staff" : "reply-item--customer"}`}
    >
      <Flex gap="middle">
        <Avatar
          src={reply.userAvatar}
          icon={<UserOutlined />}
          style={{ backgroundColor: isStaff ? "#417ca3" : "#8c8c8c" }}
        />
        <div style={{ flex: 1 }}>
          <Flex
            justify="space-between"
            align="center"
            style={{ marginBottom: 4 }}
          >
            <Flex align="center" gap={8}>
              <Text strong>{reply.userName || "User"}</Text>
              {isStaff && <Tag color="blue">{reply.userRole}</Tag>}
            </Flex>
            <Text type="secondary" style={{ fontSize: "12px" }}>
              {formatDate(reply.createdAt)}
            </Text>
          </Flex>
          <Paragraph style={{ margin: 0, whiteSpace: "pre-line" }}>
            {reply.content}
          </Paragraph>
        </div>
      </Flex>
    </div>
  );
}
