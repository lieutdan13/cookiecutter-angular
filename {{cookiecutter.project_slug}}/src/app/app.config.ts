import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
{% if cookiecutter.use_component_library != "none" %}
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
{% endif %}
{% if cookiecutter.use_component_library == "primeng" %}
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
{% endif %}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(){% if cookiecutter.use_component_library != "none" %},
    provideAnimationsAsync(){% endif %}{% if cookiecutter.use_component_library == "primeng" %},
    providePrimeNG({ theme: { preset: Aura } }){% endif %},
  ],
};
