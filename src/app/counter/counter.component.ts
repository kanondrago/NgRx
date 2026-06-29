import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css']
})
export class CounterComponent {
  counter: number = 0;

  reception(value: string){ 
    if(value === 'increment') {
      this.counter++;
    } else if(value === 'decrement') {
      this.counter--;
    } else {
      this.counter = 0;
    }
  
  }

}
