// 主题 token：浅色 / 深色
export function createTheme(mode) {
  const dark = mode === 'dark';
  return {
    dark,
    bg: dark ? '#000000' : '#F5F5F7',
    card: dark ? '#1D1D1F' : '#FFFFFF',
    text: dark ? '#F5F5F7' : '#1D1D1F',
    text2: dark ? '#A1A1A6' : '#6E6E73',
    text3: dark ? '#6E6E73' : '#86868B',
    border: dark ? '#3A3A3C' : '#D2D2D7',
    accent: dark ? '#2997FF' : '#0066CC',
    accentSoft: dark ? 'rgba(41,151,255,0.18)' : 'rgba(0,102,204,0.10)',
    danger: dark ? '#FF453A' : '#E30000',
    dangerSoft: dark ? 'rgba(255,69,58,0.18)' : 'rgba(227,0,0,0.10)',
    chip: dark ? '#2C2C2E' : '#F5F5F7',
    chipText: dark ? '#E5E5EA' : '#3A3A3C',
    inputBg: dark ? '#1D1D1F' : '#FFFFFF',
    placeholder: dark ? '#6E6E73' : '#86868B',
    // 液态玻璃
    glass: dark ? 'rgba(29,29,31,0.6)' : 'rgba(255,255,255,0.6)',
    glassStrong: dark ? 'rgba(29,29,31,0.85)' : 'rgba(255,255,255,0.85)',
    glassBorder: dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.55)',
    glassHighlight: dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.75)',
  };
}

// 液态玻璃表面（按钮 / 卡片通用）：玻璃开启时半透明，关闭时实色
export function glassSurface(theme, glass, radius = 18, strong = false) {
  if (glass) {
    return {
      backgroundColor: strong ? theme.glassStrong : theme.glass,
      borderWidth: 1,
      borderColor: theme.glassBorder,
      borderRadius: radius,
    };
  }
  return {
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: radius,
  };
}
