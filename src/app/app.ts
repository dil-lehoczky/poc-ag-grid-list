import { Component } from '@angular/core';
import { AppTableList } from './components/table-list';
import { ChatInputComponent } from './components/chat-input';

@Component({
  selector: 'app-root',
  imports: [AppTableList, ChatInputComponent],
  template: `
    <app-table-list />
    <app-chat-input />
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: min(90%, 1280px);
      gap: 2rem;
      justify-content: center;
      height: 100dvh;
    }

    app-table-list {
      margin-top: 1rem;
    }

    app-chat-input {
      margin-bottom: 1rem;
    }
  `,
})
export class App {}
