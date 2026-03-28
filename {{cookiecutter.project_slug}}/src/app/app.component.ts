import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

{% if cookiecutter.use_state_management == "ngrx-signals" %}
// Example NgRx Signal Store usage:
// import { inject } from '@angular/core';
// import { YourStore } from './stores/your.store';
// readonly store = inject(YourStore);
{% endif %}

@Component({
  selector: '{{ cookiecutter.angular_prefix }}-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = '{{ cookiecutter.project_slug }}';
}
