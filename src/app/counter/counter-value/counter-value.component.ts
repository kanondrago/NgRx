import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscriber, Subscription } from 'rxjs';
import { reset } from '../state/counter.action';
import { CounterState } from '../state/counter.state';
import { getCounter } from '../state/counter.selector';

@Component({
  selector: 'app-counter-value',
  templateUrl: './counter-value.component.html',
  styleUrls: ['./counter-value.component.css']
})
export class CounterValueComponent implements OnInit, OnDestroy {
  counter: number = 0;
  counterSub!: Subscription;

  constructor(private store: Store<{counter: CounterState}>) {}
  
  ngOnInit(): void{
    this.counterSub = this.store.select(getCounter).subscribe((counter) => {
      console.log('Counter called in action ....')
      this.counter = counter;
    })
  }

  ngOnDestroy(): void {
    if(this.counterSub) {
      this.store.dispatch(reset());
      this.counterSub.unsubscribe();
    }
  }


}
