import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { CounterInterface } from '../state/counter.state';
import { customIncrement } from '../state/counter.action';

@Component({
  selector: 'app-custom-input',
  templateUrl: './custom-input.component.html',
  styleUrls: ['./custom-input.component.css']
})
export class CustomInputComponent {
  customValue: number = 0;

  constructor(private store: Store<{counter: CounterInterface}>){
  }

  onCustomValueButtonClicked() {
    this.store.dispatch(customIncrement({value: +this.customValue}))
  }
}
