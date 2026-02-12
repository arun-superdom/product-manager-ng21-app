import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SharedDataService {
  // BehaviourSubject in rxjs
  // this will hold current message and emit new message to all subscribers
  // 1. let's create an object of BehaviourSubject
  private messageSubject = new BehaviorSubject<string>('Initial Message');

  // 2. Make it subscribable to the component (make it observable) [read-only]
  messages$: Observable<string> = this.messageSubject.asObservable();

  updateMessage(newMessage: string) {
    console.log(newMessage);
    // we are emitting new message
    this.messageSubject.next(newMessage);
  }
}
