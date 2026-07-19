import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CounterInterface } from '../state/counter.state';
import { customIncrement, showToogle } from '../state/counter.action';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-custom-input',
  templateUrl: './custom-input.component.html',
  styleUrls: ['./custom-input.component.css']
})
export class CustomInputComponent implements OnInit, OnDestroy {
  customValue: number = 0;
  toggle !: boolean;
  toggleSubs !: Subscription;

  constructor(private store: Store<{counter: CounterInterface}>){}

  ngOnInit(): void {

    this.toggleSubs = this.store.select('counter').subscribe((resp: any) => {
      console.log('Toggle called in action ....');
      this.toggle = resp.toggle;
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
