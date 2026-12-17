import { Form, Input, Select, Button, Space, Card } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { TICKET_PRIORITY } from "../../utils/constants";

const { TextArea } = Input;

export default function TicketForm({
  categories = [],
  onSubmit,
  loading = false,
  onCancel,
}) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Card title="Create New Support Ticket" style={{ borderRadius: 12 }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        requiredMark="optional"
      >
        <Form.Item
          name="title"
          label="Ticket Title"
          rules={[
            { required: true, message: "Please enter a descriptive title" },
          ]}
        >
          <Input placeholder="e.g., VPN connection fails after password reset" />
        </Form.Item>

        <Form.Item
          name="categoryId"
          label="Category"
          rules={[{ required: true, message: "Please select a category" }]}
        >
          <Select
            placeholder="Select category"
            options={categories.map((c) => ({ label: c.name, value: c.id }))}
          />
        </Form.Item>

        <Form.Item
          name="priority"
          label="Priority Level"
          initialValue={TICKET_PRIORITY.MEDIUM}
          rules={[{ required: true }]}
        >
          <Select
            options={[
              { label: "Low", value: TICKET_PRIORITY.LOW },
              { label: "Medium", value: TICKET_PRIORITY.MEDIUM },
              { label: "High", value: TICKET_PRIORITY.HIGH },
              { label: "Urgent", value: TICKET_PRIORITY.URGENT },
            ]}
          />
        </Form.Item>

        <Form.Item
          name="description"
          label="Detailed Description"
          rules={[{ required: true, message: "Please provide issue details" }]}
        >
          <TextArea
            rows={5}
            placeholder="Describe the problem, steps to reproduce, and error messages..."
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <Space justify="end" style={{ width: "100%" }}>
            {onCancel && <Button onClick={onCancel}>Cancel</Button>}
            <Button
              type="primary"
              htmlType="submit"
              icon={<SendOutlined />}
              loading={loading}
            >
              Submit Ticket
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
