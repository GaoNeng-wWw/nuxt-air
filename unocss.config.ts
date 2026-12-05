import { defineConfig, presetWind4, transformerDirectives, presetTypography, presetIcons} from 'unocss';

export default defineConfig({
  presets: [presetWind4(), presetTypography(), presetIcons({
    autoInstall: true
  })],
  transformers: [transformerDirectives()],

  theme: {
    colors: {
      page: 'var(--page)',
      primary: 'var(--primary)',
      ink: 'var(--ink)',
      muted: 'var(--muted)'
    },
    'font':{
      sans: '\'Noto Sans SC\', \'Noto Sans SC Variable\''
    }
  },
});