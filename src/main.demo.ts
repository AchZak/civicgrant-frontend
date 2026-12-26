import { HttpBackend } from '@angular/common/http';
import { mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { DemoApp } from './app/demo/demo-app';
import { DemoBackend } from './app/demo/demo-backend';
import { currentPerson } from './app/demo/demo-person';
import { DemoSession } from './app/demo/demo-session';
import { initialLanguage, localeOf } from './app/language/ui-language';
import { RuntimeConfig } from './app/runtime-config';

const language = initialLanguage();
document.documentElement.lang = localeOf[language];

async function start(): Promise<void> {
  const config: RuntimeConfig = {
    primeUiLicenseKey: await primeUiLicenseKey(),
    apiBaseUrl: '',
    entra: { tenantId: '', clientId: '', apiScope: '' },
  };
  await bootstrapApplication(
    DemoApp,
    mergeApplicationConfig(appConfig(config, new DemoSession(currentPerson().name), language), {
      providers: [{ provide: HttpBackend, useExisting: DemoBackend }],
    }),
  );
}

// The demo also runs without a config.json: PrimeNG then shows its licence banner.
async function primeUiLicenseKey(): Promise<string> {
  try {
    const response = await fetch('/config.json', { cache: 'no-cache' });
    const { primeUiLicenseKey } = (await response.json()) as Partial<RuntimeConfig>;
    return primeUiLicenseKey ?? '';
  } catch {
    return '';
  }
}

start().catch((error: unknown) => console.error(error));
