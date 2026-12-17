import { theme } from 'antd';
import { sharedTokens, sharedComponentOverrides, BRAND } from './themeConfig';

export const lightTheme = {
  algorithm: theme.defaultAlgorithm,
  token: {
    ...sharedTokens,
    colorBgBase: '#ffffff',
    colorBgContainer: '#ffffff',
    colorBgElevated: '#ffffff',
    colorBgLayout: '#f0f4f8',
    colorBgSpotlight: '#f8fafc',
    colorText: '#0f172a',
    colorTextSecondary: '#475569',
    colorTextTertiary: '#94a3b8',
    colorTextQuaternary: '#cbd5e1',
    colorBorder: '#e2e8f0',
    colorBorderSecondary: '#f1f5f9',
    colorSplit: 'rgba(0,0,0,0.04)',
    fillColor: '#f8fafc',
    fillColorHover: '#f1f5f9',
    fillColorActive: BRAND.primaryBg,
    controlItemBgActive: BRAND.primaryBg,
  },
  components: {
    ...sharedComponentOverrides,
    Layout: {
      headerBg: 'rgba(255, 255, 255, 0.82)',
      headerHeight: 64,
      headerPadding: '0 28px',
      siderBg: '#ffffff',
      bodyBg: '#f0f4f8',
    },
    Table: {
      ...sharedComponentOverrides.Table,
      headerBg: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
      headerColor: '#475569',
      headerBorderBottom: '2px solid rgba(65, 124, 163, 0.08)',
      rowHoverBg: 'linear-gradient(90deg, rgba(65, 124, 163, 0.04) 0%, transparent 100%)',
      borderColor: '#f1f5f9',
    },
    Card: {
      ...sharedComponentOverrides.Card,
      colorBgContainer: '#ffffff',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(65, 124, 163, 0.04), inset 0 1px 0 rgba(255, 255, 255, 1)',
    },
    Menu: {
      ...sharedComponentOverrides.Menu,
    },
    Button: {
      ...sharedComponentOverrides.Button,
      defaultColor: '#475569',
      defaultBorderColor: '#e2e8f0',
      defaultHoverBorderColor: BRAND.primary,
      defaultHoverColor: BRAND.primary,
    },
    Input: {
      ...sharedComponentOverrides.Input,
      colorBgContainer: '#ffffff',
      addonBg: '#f8fafc',
    },
    Select: {
      ...sharedComponentOverrides.Select,
      colorBgContainer: '#ffffff',
    },
    Modal: {
      ...sharedComponentOverrides.Modal,
      contentBg: '#ffffff',
      headerBg: 'linear-gradient(180deg, #ffffff 0%, #fafbfc 100%)',
    },
    Dropdown: {
      ...sharedComponentOverrides.Dropdown,
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
    },
  },
};

export default lightTheme;
