import { Layout, Button, Flex, Space, Badge } from "antd";
import "./AppHeader.css";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MenuOutlined,
  BellOutlined,
} from "@ant-design/icons";
import ThemeToggle from "../common/ThemeToggle";
import UserMenu from "./UserMenu";

const { Header } = Layout;

export default function AppHeader({
  collapsed,
  onToggleCollapse,
  onOpenMobileMenu,
  isMobile,
}) {
  return (
    <Header
      className="app-header-glass"
      style={{
        padding: "0 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 99,
        height: 64,
        margin: 0,
        lineHeight: "normal",
      }}
    >
      <Flex align="center" gap={8} className="header-start">
        {isMobile ? (
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={onOpenMobileMenu}
            style={{ fontSize: 18, width: 40, height: 40, borderRadius: 10 }}
          />
        ) : (
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={onToggleCollapse}
            style={{ fontSize: 18, width: 40, height: 40, borderRadius: 10 }}
          />
        )}
      </Flex>

      <Space size={6} align="center" wrap={false} className="header-actions">
        <Badge count={3} size="small" offset={[-2, 2]}>
          <Button
            type="text"
            shape="circle"
            icon={<BellOutlined />}
            style={{ width: 38, height: 38, borderRadius: 10, fontSize: 16 }}
          />
        </Badge>
        <ThemeToggle />
        <div className="header-divider" />
        <UserMenu />
      </Space>
    </Header>
  );
}
