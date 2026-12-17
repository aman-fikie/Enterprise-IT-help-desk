import { Typography, Breadcrumb, Flex, Space } from "antd";
import { Link } from "react-router-dom";

const { Title, Paragraph } = Typography;

export default function PageHeader({
  title,
  description,
  breadcrumbs = [],
  extra,
}) {
  const breadcrumbItems = breadcrumbs.map((item, index) => ({
    key: index,
    title: item.path ? <Link to={item.path}>{item.title}</Link> : item.title,
  }));

  return (
    <div style={{ marginBottom: 24 }}>
      {breadcrumbs.length > 0 && (
        <Breadcrumb items={breadcrumbItems} style={{ marginBottom: 12 }} />
      )}
      <Flex justify="space-between" align="flex-start" wrap="wrap" gap="middle">
        <div>
          <Title level={3} style={{ margin: 0 }}>
            {title}
          </Title>
          {description && (
            <Paragraph type="secondary" style={{ margin: "4px 0 0 0" }}>
              {description}
            </Paragraph>
          )}
        </div>
        {extra && <Space>{extra}</Space>}
      </Flex>
    </div>
  );
}
