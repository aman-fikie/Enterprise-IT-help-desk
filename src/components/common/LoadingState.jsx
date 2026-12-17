import { Spin, Flex } from "antd";

export default function LoadingState({
  tip = "Loading data...",
  minHeight = 240,
}) {
  return (
    <Flex align="center" justify="center" style={{ minHeight, width: "100%" }}>
      <Spin size="large" tip={tip} />
    </Flex>
  );
}
