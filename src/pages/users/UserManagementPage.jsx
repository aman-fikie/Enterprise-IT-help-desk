import { useState } from "react";
import { Card, Input, Select, Button, Space, Typography, Row, Col, Breadcrumb, message } from "antd";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useUserStore } from "../../store/userStore";
import UserTable from "../../components/users/UserTable";
import UserForm from "../../components/users/UserForm";
import { USER_ROLES } from "../../utils/constants";

const { Title, Text } = Typography;

export default function UserManagementPage() {
  const { users, loading, createUser, updateUser, toggleUserStatus } = useUserStore();
  const [searchText, setSearchText] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchText.toLowerCase()) ||
      u.email.toLowerCase().includes(searchText.toLowerCase());
    const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleCreate = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (editingUser) {
        updateUser(editingUser.id, values);
        message.success(`User "${values.name}" updated successfully.`);
      } else {
        await createUser(values);
        message.success(`User "${values.name}" created successfully.`);
      }
      setIsModalOpen(false);
      setEditingUser(null);
    } catch {
      message.error("Operation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = (userId) => {
    toggleUserStatus(userId);
    message.success("User status updated.");
  };

  const handleDelete = (userId) => {
    updateUser(userId, { isActive: false });
    message.success("User deactivated.");
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: "User Management" },
        ]}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>User Management</Title>
          <Text type="secondary">
            Manage user accounts, support agent permissions, and system access
          </Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={handleCreate}
        >
          Add New User
        </Button>
      </div>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={12}>
            <Input
              placeholder="Search users by name or email..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={18} md={8}>
            <Select
              style={{ width: "100%" }}
              value={roleFilter}
              onChange={setRoleFilter}
              options={[
                { value: "ALL", label: "All Roles" },
                { value: USER_ROLES.ADMIN, label: "Administrator" },
                { value: USER_ROLES.AGENT, label: "Support Agent" },
                { value: USER_ROLES.CUSTOMER, label: "Customer" },
              ]}
            />
          </Col>
          <Col xs={6} md={4} style={{ textAlign: "right" }}>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => { setSearchText(""); setRoleFilter("ALL"); }}
            >
              Reset
            </Button>
          </Col>
        </Row>
      </Card>

      <UserTable
        users={filteredUsers}
        loading={loading}
        onEdit={handleEdit}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
      />

      <UserForm
        visible={isModalOpen}
        initialValues={editingUser}
        loading={submitting}
        onSubmit={handleSubmit}
        onCancel={() => { setIsModalOpen(false); setEditingUser(null); }}
      />
    </Space>
  );
}
