import { useState } from "react";
import { Card, Input, Button, Flex } from "antd";
import { SendOutlined } from "@ant-design/icons";

const { TextArea } = Input;

export default function ReplyForm({ onSubmit, loading = false }) {
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!content.trim()) return;
    onSubmit(content);
    setContent("");
  };

  return (
    <Card size="small" style={{ borderRadius: 12, marginTop: 16 }}>
      <TextArea
        rows={3}
        placeholder="Type your response here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ marginBottom: 12 }}
      />
      <Flex justify="flex-end">
        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSubmit}
          loading={loading}
          disabled={!content.trim()}
        >
          Post Reply
        </Button>
      </Flex>
    </Card>
  );
}
