import { Component } from '@angular/core';
import { SharedDataService } from '../../../shared/services/shared-data-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child-one',
  imports: [FormsModule],
  template: `
    <div class="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
      <h2 class="text-xl font-semibold mb-4 text-blue-700">Child Component 1</h2>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2"> Send New Message: </label>
        <input
          type="text"
          [(ngModel)]="newMessage"
          class="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
          placeholder="Type a message..."
        />
        <button
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
          (click)="handleSend()"
        >
          Send to Child 2
        </button>
      </div>
    </div>
  `,
  styles: ``,
})
export class ChildOne {
  newMessage = '';

  constructor(private sharedDataService: SharedDataService) {}

  handleSend() {
    console.log(this.newMessage);
    // send this to sharedDataService
    this.sharedDataService.updateMessage(this.newMessage);
  }
}
