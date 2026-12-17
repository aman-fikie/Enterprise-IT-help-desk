import { Space } from "antd";
import { CustomerServiceFilled } from "@ant-design/icons";

export default function AppLogo({ collapsed = false }) {
  return (
    <Space align="center" style={{ cursor: "pointer", userSelect: "none" }}>
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: "linear-gradient(135deg, #417ca3 0%, #2d6a8f 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          boxShadow: "0 2px 8px rgba(65, 124, 163, 0.35)",
        }}
      >
        <CustomerServiceFilled style={{ fontSize: 20 }} />
      </div>
      {!collapsed && (
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.3px", lineHeight: 1.2 }}>
            HelpDesk
          </div>
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase" }}>
            Enterprise
          </div>
        </div>
      )}
    </Space>
  );
}
