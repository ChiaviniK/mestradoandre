export const Colors = {
  // Medical Dark Theme
  background: '#0B0F19',
  surface: '#1A2138',
  surfaceHighlight: '#2A3452',
  
  // Accents
  primary: '#00E5FF', // Cyan / Neon Blue
  secondary: '#FF3366', // Medical Red / Pink (for warnings/critical info)
  accent: '#7C4DFF', // Purple for XP / Gamification
  success: '#00E676', // Green for correct answers
  
  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#A0ABCC',
  textMuted: '#626C8D',

  // Gradients (cast as const for LinearGradient tuple requirement)
  primaryGradient: ['#00E5FF', '#0097A7'] as const,
  xpGradient: ['#7C4DFF', '#512DA8'] as const,
  dangerGradient: ['#FF3366', '#C51162'] as const,
};

export const Typography = {
  h1: { fontSize: 28, fontWeight: 'bold' as const, color: Colors.textPrimary },
  h2: { fontSize: 22, fontWeight: 'bold' as const, color: Colors.textPrimary },
  h3: { fontSize: 18, fontWeight: '600' as const, color: Colors.textPrimary },
  body: { fontSize: 16, color: Colors.textSecondary },
  bodySmall: { fontSize: 14, color: Colors.textMuted },
  caption: { fontSize: 12, color: Colors.textMuted, textTransform: 'uppercase' as const, letterSpacing: 1 },
};
