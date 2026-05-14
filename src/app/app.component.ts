import { Component, afterRender } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>Angular Migration Test</h1>
    <p>Testing afterRender migration</p>
  `,
})
export class AppComponent {
  constructor() {
    afterRender(() => {
      console.log('afterRender executed');
    });
  }
}
