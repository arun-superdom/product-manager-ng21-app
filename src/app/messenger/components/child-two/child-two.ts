import { Component } from '@angular/core';
import { SharedDataService } from '../../../shared/services/shared-data-service';

@Component({
  selector: 'app-child-two',
  imports: [],
  template: `
    <div class="bg-green-50 border-2 border-green-300 rounded-lg p-6">
      <h2 class="text-xl font-semibold mb-4 text-green-700">Child Component 2</h2>

      <div class="mb-4">
        <p class="text-sm text-gray-600 mb-2">Received Message:</p>
        <div class="bg-white p-3 rounded border border-green-200">
          Received Message: {{ receivedMessage }}
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ChildTwo {
  receivedMessage: string = '';

  constructor(private sharedDataService: SharedDataService) {
    this.sharedDataService.messages$.subscribe((data: any) => {
      console.log(data);
      this.receivedMessage = data;
    });
  }
}
