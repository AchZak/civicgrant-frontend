import { TranslocoService } from '@jsverse/transloco';
import { Confirmation, ConfirmationService } from 'primeng/api';

interface ConfirmTexts {
  readonly heading: string;
  readonly message: string;
  readonly accept: string;
  readonly reject: string;
}

// A ConfirmDialog's texts from a `confirm { heading, message, accept, reject }` key.
export function confirmTexts(
  transloco: TranslocoService,
  key: string,
  messageParams?: Record<string, unknown>,
): Pick<Confirmation, 'header' | 'message' | 'acceptLabel' | 'rejectLabel' | 'rejectButtonProps'> {
  const texts = transloco.translateObject<ConfirmTexts>(key, { message: messageParams });
  return {
    header: texts.heading,
    message: texts.message,
    acceptLabel: texts.accept,
    rejectLabel: texts.reject,
    rejectButtonProps: { outlined: true },
  };
}

// Closing the dialog counts as a no.
export function confirmed(
  confirmation: ConfirmationService,
  options: Confirmation,
): Promise<boolean> {
  return new Promise((resolve) =>
    confirmation.confirm({
      ...options,
      accept: () => resolve(true),
      reject: () => resolve(false),
    }),
  );
}
