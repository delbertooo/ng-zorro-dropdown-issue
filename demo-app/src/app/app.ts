import { Component } from '@angular/core';
import { DropdownDemoComponent } from 'my-lib';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DropdownDemoComponent],
  template: `<lib-dropdown-demo />`
})
export class AppComponent {}
