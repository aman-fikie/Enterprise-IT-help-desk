import { theme } from 'antd';
import { sharedTokens, sharedComponentOverrides, BRAND } from './themeConfig';

/**
 * Dark Theme — Brand-based palette derived from #417CA3
 *
 * Every surface, border, and text color carries a blue tint from the brand.
 * No neutral grays — the entire dark mode feels cohesive with the brand identity.
 *
 * Palette (from darkest to lightest):
 *   Deepest  #081420 — page background
 *   Base     #0c1a28 — sidebar, drawers, input backgrounds
 *   Surface  #102235 — cards, tables, containers
 *   Elevated #182c3e — tooltips, messages, popovers
 *   Spotlight#162a3c — fills, hover states
 *   Border   #1e3547 — primary borders
 *   Border2  #162d3e — secondary borders
 *
 * Text:
 *   Primary   #e8f1f8 — near-white with blue warmth
 *   Secondary #8fb8d4 — brand-tinted secondary
 *   Tertiary  #6894b3 — brand-tinted muted
 *   Dim       #4a7590 — brand-tinted dimmest
 */
export const darkTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    ...sharedTokens,
    colorPrimary: '#5a9bc4',
    colorBgBase: '#0c1a28',
    colorBgContainer: '#102235',
    colorBgElevated: '#182c3e',
    colorBgLayout: '#081420',
    colorBgSpotlight: '#162a3c',
    colorText: '#e8f1f8',
    colorTextSecondary: '#8fb8d4',
    colorTextTertiary: '#6894b3',
    colorTextQuaternary: '#4a7590',
    colorBorder: '#1e3547',
    colorBorderSecondary: '#162d3e',
    colorSplit: 'rgba(65, 124, 163, 0.08)',
    fillColor: '#162a3c',
    fillColorHover: '#1e3547',
    fillColorActive: 'rgba(65, 124, 163, 0.18)',
    controlItemBgActive: 'rgba(65, 124, 163, 0.14)',
  },
  components: {
    ...sharedComponentOverrides,
    Layout: {
      headerBg: 'rgba(12, 26, 40, 0.85)',
      headerHeight: 64,
      headerPadding: '0 28px',
      siderBg: '#0c1a28',
      bodyBg: '#081420',
    },
    Table: {
      ...sharedComponentOverrides.Table,
      headerBg: 'linear-gradient(180deg, #102235 0%, #0e1e2e 100%)',
      headerColor: '#8fb8d4',
      headerBorderBottom: '1px solid rgba(65, 124, 163, 0.12)',
      rowHoverBg: 'rgba(65, 124, 163, 0.08)',
      borderColor: '#182c3e',
      colorBgContainer: '#102235',
    },
    Card: {
      ...sharedComponentOverrides.Card,
      colorBgContainer: 'linear-gradient(145deg, #102235 0%, #0f2232 100%)',
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(65, 124, 163, 0.04)',
    },
    Menu: {
      ...sharedComponentOverrides.Menu,
      itemColor: '#6894b3',
      itemHoverColor: '#e8f1f8',
      itemHoverBg: 'linear-gradient(90deg, rgba(65, 124, 163, 0.12) 0%, rgba(65, 124, 163, 0.04) 100%)',
      itemSelectedColor: '#e8f1f8',
      itemSelectedBg: 'linear-gradient(90deg, rgba(65, 124, 163, 0.2) 0%, rgba(65, 124, 163, 0.08) 100%)',
      itemActiveBg: 'rgba(65, 124, 163, 0.15)',
    },
    Button: {
      ...sharedComponentOverrides.Button,
      colorPrimary: '#417ca3',
      colorPrimaryHover: '#5a9bc4',
      defaultColor: '#8fb8d4',
      defaultBorderColor: '#1e3547',
      defaultHoverBorderColor: '#5a9bc4',
      defaultHoverColor: '#e8f1f8',
    },
    Input: {
      ...sharedComponentOverrides.Input,
      colorBgContainer: '#0c1a28',
      colorBorder: '#1e3547',
      activeShadow: '0 0 0 2px rgba(65, 124, 163, 0.18)',
      addonBg: '#102235',
    },
    Select: {
      ...sharedComponentOverrides.Select,
      colorBgContainer: '#0c1a28',
      colorBorder: '#1e3547',
    },
    Modal: {
      ...sharedComponentOverrides.Modal,
      contentBg: 'linear-gradient(180deg, #102235 0%, #0e1e2e 100%)',
      headerBg: 'transparent',
    },
    Dropdown: {
      ...sharedComponentOverrides.Dropdown,
      boxShadow: '0 16px 48px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3)',
    },
    Tabs: {
      ...sharedComponentOverrides.Tabs,
      cardActiveBg: 'rgba(65, 124, 163, 0.1)',
    },
    Pagination: {
      ...sharedComponentOverrides.Pagination,
      itemActiveBg: '#417ca3',
    },
    Descriptions: {
      labelBg: 'rgba(12, 26, 40, 0.5)',
      contentColor: '#e8f1f8',
      labelColor: '#8fb8d4',
      borderColor: 'rgba(65, 124, 163, 0.10)',
    },
    Drawer: {
      colorBgElevated: '#0c1a28',
    },
    Empty: {
      colorTextDescription: '#6894b3',
    },
    Form: {
      labelColor: '#8fb8d4',
    },
    Tooltip: {
      colorBgSpotlight: '#182c3e',
      colorTextLightSolid: '#e8f1f8',
    },
    Popover: {
      colorBgElevated: '#102235',
    },
    Divider: {
      colorSplit: 'rgba(65, 124, 163, 0.10)',
    },
    Switch: {
      colorPrimary: '#417ca3',
      colorPrimaryHover: '#5a9bc4',
    },
    Result: {
      colorTextDescription: '#8fb8d4',
    },
  },
};

export default darkTheme;
