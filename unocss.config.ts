import { defineConfig, presetWind4, transformerDirectives } from 'unocss';

export default defineConfig({
  presets: [presetWind4()],
  transformers: [transformerDirectives()],

  theme: {
    colors: {
      page: 'var(--page)',
      primary: 'var(--primary)',
      ink: 'var(--ink)',
    },
    'font':{
      sans: '\'Noto Sans SC\', \'Noto Sans SC Variable\''
    }
  },
});