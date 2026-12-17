import { useEffect } from "react";
import { Form, Input, Button, Space, Modal } from "antd";

const { TextArea } = Input;

/**
 * Modal form for creating and updating support categories.
 * @param {Object} props
 * @param {boolean} props.visible - Modal visibility state
 * @param {Object|null} props.initialValues - Category object if editing, null if creating
 * @param {boolean} props.loading - Form submission loading state
 * @param {Function} props.onSubmit - Callback executing form submission
 * @param {Function} props.onCancel - Callback closing modal
 */
export default function CategoryForm({
  visible,
  initialValues = null,
  loading = false,
  onSubmit,
  onCancel,
}) {
  const [form] = Form.useForm();
  const isEditing = Boolean(initialValues);

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        form.setFieldsValue(initialValues);
      } else {
        form.resetFields();
      }
    }
  }, [visible, initialValues, form]);

  const handleFinish = (values) => {
    onSubmit(values);
  };

  return (
    <Modal
      open={visible}
      title={isEditing ? "Edit Category" : "Create New Category"}
      onCancel={onCancel}
      footer={null}
      destroyOnClose
      style={{ borderRadius: 12 }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        requiredMark="optional"
        style={{ marginTop: 16 }}
      >
        <Form.Item
          name="name"
          label="Category Name"
          rules={[{ required: true, message: "Please enter category name" }]}
        >
          <Input placeholder="e.g. Hardware & Equipment" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[
            { required: true, message: "Please provide a brief description" },
          ]}
        >
          <TextArea
            rows={4}
            placeholder="Describe what kind of issues belong in this category..."
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
          <Space justify="end" style={{ width: "100%" }}>
            <Button onClick={onCancel}>Cancel</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
            >
              {isEditing ? "Update Category" : "Create Category"}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}
