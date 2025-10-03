import { Component } from '@angular/core';
import { AppTableList } from './table-list';

@Component({
  selector: 'app-root',
  imports: [AppTableList],
  template: ` <app-table-list /> `,
  styles: `
    :host {
      width: min(90%, 1280px);
      margin-inline: auto;
    }
  `,
})
export class App {}
