import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import "./SearchInput.css";

export default function SearchInput({
  placeholder = "Search tickets...",
  value,
  onChange,
  onSearch,
  allowClear = true,
  style,
}) {
  return (
    <Input
      placeholder={placeholder}
      prefix={<SearchOutlined className="search-input-icon" />}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      onPressEnter={(e) => onSearch?.(e.target.value)}
      allowClear={allowClear}
      style={{ width: 280, ...style }}
    />
  );
}
