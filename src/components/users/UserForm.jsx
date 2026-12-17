import { useEffect } from "react";
import { Form, Input, Select, Switch, Button, Space, Modal } from "antd";
import { USER_ROLES } from "../../utils/constants";

/**
 * Modal form for creating and updating user profiles.
 * @param {Object} props
 * @param {boolean} props.visible - Modal visibility state
 * @param {Object|null} props.initialValues - User data object if editing, null if creating
 * @param {boolean} props.loading - Form submission loading state
 * @param {Function} props.onSubmit - Callback executing form submission
 * @param {Function} props.onCancel - Callback closing the modal
 */
export default function UserForm({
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
        form.setFieldsValue({
          role: USER_ROLES.CUSTOMER,
          isActive: true,
        });
      }
    }
  }, [visible, initialValues, form]);

  const handleFinish = (values) => {
    onSubmit(values);
  };

  return (
    <Modal
      open={visible}
      title={isEditing ? "Edit User Account" : "Create New User"}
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
          label="Full Name"
          rules={[
            { required: true, message: "Please enter the user full name" },
          ]}
        >
          <Input placeholder="e.g. Alex Morgan" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email Address"
          rules={[
            { required: true, message: "Please enter email address" },
            { type: "email", message: "Please enter a valid email address" },
          ]}
        >
          <Input
            placeholder="e.g. alex.morgan@company.com"
            disabled={isEditing}
          />
        </Form.Item>

        <Form.Item
          name="role"
          label="Role Assignment"
          rules={[{ required: true, message: "Please select a system role" }]}
        >
          <Select
            options={[
              { label: "Customer", value: USER_ROLES.CUSTOMER },
              { label: "Support Agent", value: USER_ROLES.AGENT },
              { label: "Administrator", value: USER_ROLES.ADMIN },
            ]}
          />
        </Form.Item>

        <Form.Item
          name="isActive"
          label="Account Status"
          valuePropName="checked"
        >
          <Switch checkedChildren="Active" unCheckedChildren="Disabled" />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
          <Space justify="end" style={{ width: "100%" }}>
            <Button onClick={onCancel}>Cancel</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
            >
              {isEditing ? "Update User" : "Create User"}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}
