import { Result, Button, Space, Card } from "antd";
import { HomeOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

/**
 * 403 Access Denied / Unauthorized Page Component
 */
export default function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <Card
        bordered={false}
        style={{
          maxWidth: 600,
          width: "100%",
          borderRadius: 16,
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Result
          status="403"
          title="403"
          subTitle="Access Denied. You do not have permission to view this page."
          extra={
            <Space size="middle">
              <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
                Go Back
              </Button>
              <Button
                type="primary"
                icon={<HomeOutlined />}
                onClick={() => navigate("/dashboard")}
              >
                Return to Dashboard
              </Button>
            </Space>
          }
        />
      </Card>
    </div>
  );
}
