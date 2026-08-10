import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VolunteerFormComponent } from './features/volunteer-form/volunteer-form.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,VolunteerFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cphd-ui');
}
