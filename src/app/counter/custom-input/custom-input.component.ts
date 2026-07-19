import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CounterState } from '../state/counter.state';
import { customIncrement, showToogle } from '../state/counter.action';
import { Subscription } from 'rxjs';
import { getToggle } from '../state/counter.selector';

@Component({
  selector: 'app-custom-input',
  templateUrl: './custom-input.component.html',
  styleUrls: ['./custom-input.component.css']
})
export class CustomInputComponent implements OnInit, OnDestroy {
  customValue: number = 0;
  toggle !: boolean;
  toggleSubs !: Subscription;

  constructor(private store: Store<{counter: CounterState}>){}

  ngOnInit(): void {

    this.toggleSubs = this.store.select(getToggle).subscribe((toggle: any) => {
      console.log('Toggle called in action ....');
      this.toggle = toggle;
    })

  }

  ngOnDestroy(): void {
    this.onToggleVisible();
    this.toggleSubs.unsubscribe();
  }

  onCustomValueButtonClicked() {
    this.store.dispatch(customIncrement({value: +this.customValue}))
  }

  onToggleVisible() {
    this.store.dispatch(showToogle())
    // this.toggle = !this.toggle;
  }
}
