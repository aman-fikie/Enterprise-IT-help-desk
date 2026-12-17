import { useState } from "react";
import { Card, Input, Button, Space, Typography, Row, Col, Breadcrumb, message } from "antd";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useCategoryStore } from "../../store/categoryStore";
import CategoryTable from "../../components/categories/CategoryTable";
import CategoryForm from "../../components/categories/CategoryForm";

const { Title, Text } = Typography;

export default function CategoryManagementPage() {
  const { categories, loading, createCategory, updateCategory, deleteCategory } = useCategoryStore();
  const [searchText, setSearchText] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const filteredCategories = categories.filter((cat) => {
    const q = searchText.toLowerCase();
    return (
      cat.name.toLowerCase().includes(q) ||
      (cat.description && cat.description.toLowerCase().includes(q))
    );
  });

  const handleCreate = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleSubmit = (values) => {
    if (editingCategory) {
      updateCategory(editingCategory.id, values);
      message.success(`Category "${values.name}" updated successfully.`);
    } else {
      createCategory(values);
      message.success(`Category "${values.name}" created successfully.`);
    }
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const handleDelete = (id) => {
    deleteCategory(id);
    message.success("Category deleted.");
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: "Category Management" },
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
          <Title level={3} style={{ margin: 0 }}>Category Management</Title>
          <Text type="secondary">
            Organize support ticket routing and classification categories
          </Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={handleCreate}
        >
          Add New Category
        </Button>
      </div>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={16}>
            <Input
              placeholder="Search category name or description..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} md={8} style={{ textAlign: "right" }}>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => setSearchText("")}
            >
              Reset
            </Button>
          </Col>
        </Row>
      </Card>

      <CategoryTable
        categories={filteredCategories}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <CategoryForm
        visible={isModalOpen}
        initialValues={editingCategory}
        loading={submitting}
        onSubmit={handleSubmit}
        onCancel={() => { setIsModalOpen(false); setEditingCategory(null); }}
      />
    </Space>
  );
}
