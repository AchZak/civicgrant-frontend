import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const civicGrantPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#f1f5fc',
      100: '#e0e9f8',
      200: '#c5d6f2',
      300: '#9dbae8',
      400: '#6f96da',
      500: '#4c76cb',
      600: '#365cb5',
      700: '#2a4a98',
      800: '#253f7c',
      900: '#1f3363',
      950: '#14213f',
      // Aura's default, 500, gives white button text less than WCAG AA asks for.
      color: '{primary.700}',
      hoverColor: '{primary.800}',
      activeColor: '{primary.900}',
    },
    formField: {
      paddingX: '0.75rem',
      paddingY: '0.5rem',
      // Aura's red makes an example in an empty field look like a wrong answer.
      invalidPlaceholderColor: '{form.field.placeholder.color}',
    },
  },
  components: {
    button: {
      root: {
        paddingX: '0.875rem',
        label: { fontWeight: '600' },
      },
      // Aura's red.500 is under WCAG AA, as text on white and behind white text.
      colorScheme: {
        light: {
          root: {
            danger: {
              background: '{red.700}',
              borderColor: '{red.700}',
              hoverBackground: '{red.800}',
              hoverBorderColor: '{red.800}',
              activeBackground: '{red.900}',
              activeBorderColor: '{red.900}',
            },
          },
          text: { danger: { color: '{red.700}' } },
        },
      },
    },
    datatable: {
      headerCell: {
        background: '{surface.50}',
        color: '{text.muted.color}',
        padding: '0.75rem 1.25rem',
      },
      row: { hoverBackground: '{surface.50}' },
      bodyCell: { padding: '0.875rem 1.25rem' },
    },
    // Aura's 600 on its own light background is under WCAG AA for green and red.
    message: {
      root: { borderRadius: '{border.radius.lg}' },
      content: { padding: '0.75rem 1rem', gap: '0.625rem' },
      info: { background: '{primary.50}', borderColor: '{primary.200}', color: '{primary.800}' },
      success: { color: '{green.700}' },
      error: { color: '{red.700}' },
    },
    metergroup: {
      meters: { background: '{surface.200}', size: '0.5rem' },
    },
    // Without its own padding, five pages and both arrows fit on one line on a phone.
    paginator: {
      root: { padding: '0' },
    },
    tag: {
      root: { fontWeight: '600', padding: '0.1875rem 0.625rem', gap: '0.375rem' },
      contrast: { background: '{violet.100}', color: '{violet.700}' },
    },
    timeline: {
      event: { minHeight: '0' },
    },
  },
});
