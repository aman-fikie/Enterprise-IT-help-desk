import { Card, Empty, Typography } from "antd";
import ReplyItem from "./ReplyItem";

const { Title } = Typography;

export default function ReplyList({ replies = [] }) {
  return (
    <Card style={{ borderRadius: 12 }}>
      <Title level={5} style={{ marginBottom: 16 }}>
        Discussion History ({replies.length})
      </Title>
      {replies.length === 0 ? (
        <Empty description="No replies posted yet." />
      ) : (
        replies.map((reply) => <ReplyItem key={reply.id} reply={reply} />)
      )}
    </Card>
  );
}
