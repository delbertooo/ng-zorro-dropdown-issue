import { Component } from '@angular/core';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';

@Component({
  selector: 'lib-dropdown-demo',
  standalone: true,
  imports: [NzDropDownModule],
  template: `
    <a nz-dropdown [nzDropdownMenu]="menu">
      Click me
    </a>
    <nz-dropdown-menu #menu="nzDropdownMenu">
      <ul nz-menu>
        <li nz-menu-item>Item 1</li>
        <li nz-menu-item>Item 2</li>
      </ul>
    </nz-dropdown-menu>
  `,
})
export class DropdownDemoComponent {}
