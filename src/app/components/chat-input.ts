import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-chat-input',
  imports: [],
  template: ` <div class="form-field">
    <label for="message-input">Enter your message:</label>
    <input id="message-input" type="text" />
  </div>`,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      background-color: white;
      border: 1px solid #e2e2e2;
      border-radius: 0.5rem;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    input {
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      border: 1px solid #ccc;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatInputComponent {}
