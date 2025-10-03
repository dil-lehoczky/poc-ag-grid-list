import { Component } from '@angular/core';
import { AppTableList } from './components/table-list';
import { ChatInputComponent } from './components/chat-input';

@Component({
  selector: 'app-root',
  imports: [AppTableList, ChatInputComponent],
  template: ` <app-table-list /> <app-chat-input />`,
  styles: `
    :host {
      width: min(90%, 1280px);
      margin-inline: auto;
    }
  `,
})
export class App {}
