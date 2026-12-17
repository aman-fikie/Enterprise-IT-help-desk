/**
 * Enterprise Helpdesk - Design System Tokens
 * Brand: #417ca3 (Steel Blue)
 */

export const BRAND = {
  primary: '#417ca3',
  primaryLight: '#5a9bc4',
  primaryLighter: '#8ec5e8',
  primaryDark: '#336383',
  primaryDarker: '#274b63',
  primaryBg: 'rgba(65, 124, 163, 0.06)',
  primaryBgHover: 'rgba(65, 124, 163, 0.10)',
  primaryBorder: 'rgba(65, 124, 163, 0.25)',
  gradient: 'linear-gradient(135deg, #417ca3 0%, #2d6a8f 50%, #1e5575 100%)',
  gradientSoft: 'linear-gradient(135deg, rgba(65,124,163,0.08) 0%, rgba(30,85,117,0.04) 100%)',
  gradientVivid: 'linear-gradient(135deg, #5a9bc4 0%, #417ca3 50%, #2d6a8f 100%)',
  shadowSm: '0 1px 3px rgba(65, 124, 163, 0.08)',
  shadowMd: '0 4px 12px rgba(65, 124, 163, 0.10)',
  shadowLg: '0 8px 24px rgba(65, 124, 163, 0.12)',
  shadowXl: '0 16px 48px rgba(65, 124, 163, 0.16)',
};

export const sharedTokens = {
  colorPrimary: BRAND.primary,
  colorLink: BRAND.primary,
  colorLinkHover: BRAND.primaryLight,
  fontFamily:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  fontSize: 14,
  fontSizeHeading1: 32,
  fontSizeHeading2: 26,
  fontSizeHeading3: 22,
  fontSizeHeading4: 18,
  lineHeight: 1.6,
  borderRadius: 10,
  borderRadiusLG: 14,
  borderRadiusSM: 8,
  borderRadiusXS: 6,
  wireframe: false,
  colorSuccess: '#22c55e',
  colorWarning: '#f59e0b',
  colorError: '#ef4444',
  colorInfo: BRAND.primary,
  motionDurationSlow: '0.25s',
  motionEaseInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
};

export const sharedComponentOverrides = {
  Button: {
    colorPrimary: BRAND.primary,
    colorPrimaryHover: BRAND.primaryLight,
    colorPrimaryActive: BRAND.primaryDark,
    controlHeight: 40,
    controlHeightLG: 46,
    controlHeightSM: 32,
    borderRadius: 10,
    borderRadiusLG: 12,
    fontWeight: 500,
    defaultShadow: '0 1px 2px rgba(0,0,0,0.04)',
    primaryShadow: BRAND.shadowSm,
  },
  Table: {
    borderRadius: 14,
    headerBg: 'transparent',
    headerColor: '#64748b',
    headerFontWeight: 600,
    headerBorderRadius: 0,
    rowHoverBg: BRAND.primaryBg,
    colorBgContainer: 'transparent',
    fontSize: 13,
    cellPaddingBlockSM: 10,
    cellPaddingInlineSM: 12,
  },
  Card: {
    borderRadiusLG: 14,
    boxShadowTertiary: BRAND.shadowSm,
    paddingLG: 24,
  },
  Modal: {
    borderRadiusLG: 16,
    contentPadding: 28,
    headerFontSize: 18,
    headerFontWeight: 600,
  },
  Input: {
    controlHeight: 40,
    controlHeightLG: 46,
    borderRadius: 10,
    activeShadow: `0 0 0 2px ${BRAND.primaryBgHover}`,
  },
  Select: {
    controlHeight: 40,
    controlHeightLG: 46,
    borderRadius: 10,
  },
  Tag: {
    borderRadiusSM: 8,
    defaultBg: BRAND.primaryBg,
    fontWeight: 500,
  },
  Breadcrumb: {
    fontSize: 13,
    separatorColor: '#cbd5e1',
  },
  Menu: {
    itemBorderRadius: 10,
    itemMarginInline: 8,
    itemPaddingInline: 14,
    itemFontWeight: 500,
    iconSize: 16,
    itemColor: '#64748b',
    itemHoverColor: BRAND.primary,
    itemHoverBg: BRAND.primaryBg,
    itemSelectedColor: BRAND.primary,
    itemSelectedBg: BRAND.primaryBg,
    itemActiveBg: BRAND.primaryBgHover,
  },
  Pagination: {
    borderRadius: 10,
    itemBorderRadius: 8,
    itemActiveBg: BRAND.primary,
  },
  Dropdown: {
    borderRadiusLG: 12,
    boxShadowTertiary: '0 8px 32px rgba(0,0,0,0.12)',
  },
  Tabs: {
    cardBorderRadius: 10,
    cardActiveBg: BRAND.primaryBg,
  },
  Notification: {
    borderRadiusLG: 12,
  },
};
