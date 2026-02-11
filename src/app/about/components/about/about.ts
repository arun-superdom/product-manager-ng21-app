import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  imports: [FormsModule],
  template: `
    <div>
      <h1>Angular Data Binding and Component Communication</h1>

      <h2>Data Binding</h2>
      <h4>1. Interpolation</h4>
      <p>Welcome to the {{ appName }}!</p>

      <h4>2. Property Binding</h4>
      <p [title]="appName">Hover over this text to see the app name.</p>
      <input
        type="text"
        [value]="appName"
        class="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
      />

      <h4>3. Event Binding</h4>
      <button
        class="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        (click)="handleClick()"
      >
        Click Me
      </button>

      <h4>4. Two-Way Binding</h4>
      <p>Course Name: {{ courseName }}</p>
      <input
        type="text"
        class="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        [(ngModel)]="courseName"
      />
    </div>
  `,
  styles: ``,
})
export class About {
  appName = 'Product Manager App';

  courseName = 'Angular 21';

  handleClick() {
    alert('Button clicked!');
  }
}
