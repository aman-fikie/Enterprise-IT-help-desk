import { useState } from "react";
import "./LoginPage.css";
import {
  Form,
  Input,
  Button,
  Alert,
  Typography,
  Checkbox,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  LoginOutlined,
  CustomerServiceOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks";

const { Title, Text, Link } = Typography;

export default function LoginPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (values) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const result = await login(values.email, values.password);
      if (result) navigate(from, { replace: true });
    } catch (error) {
      setErrorMsg(error.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Brand Icon */}
      <div className="login-brand-icon">
        <CustomerServiceOutlined />
      </div>

      {/* Heading */}
      <div className="login-header">
        <Title level={3} className="auth-title">
          Welcome Back
        </Title>
        <Text className="auth-subtitle">
          Sign in to your support dashboard
        </Text>
      </div>

      {/* Error */}
      {errorMsg && (
        <Alert
          message={errorMsg}
          type="error"
          showIcon
          closable
          onClose={() => setErrorMsg(null)}
          className="login-alert"
        />
      )}

      {/* Form */}
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
        className="login-form"
        size="large"
      >
        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Please enter a valid email address" },
          ]}
        >
          <Input
            prefix={<UserOutlined className="login-input-icon" />}
            placeholder="Email address"
            autoComplete="email"
            className="login-input"
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[
            { required: true, message: "Please enter your password" },
            { min: 6, message: "Password must be at least 6 characters" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined className="login-input-icon" />}
            placeholder="Password"
            autoComplete="current-password"
            className="login-input"
            iconRender={(visible) =>
              visible ? (
                <EyeTwoTone twoToneColor="#5a9bc4" className="login-eye-icon" />
              ) : (
                <EyeInvisibleOutlined className="login-input-icon login-eye-icon" />
              )
            }
          />
        </Form.Item>

        <Form.Item className="login-form-item--actions">
          <div className="login-actions-row">
            <Checkbox className="login-checkbox">Remember me</Checkbox>
            <Link
              className="login-forgot-link"
              onClick={(e) => e.preventDefault()}
            >
              Forgot password?
            </Link>
          </div>
        </Form.Item>

        <Form.Item className="login-form-item--submit">
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            icon={!loading ? <LoginOutlined /> : null}
            className="login-submit-btn"
          >
            Sign In
          </Button>
        </Form.Item>
      </Form>

      {/* Footer */}
      <div className="login-footer">
        <Text className="auth-footer-text">
          Enterprise Helpdesk v1.0
        </Text>
      </div>
    </div>
  );
}
