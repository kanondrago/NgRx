import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscriber, Subscription } from 'rxjs';
import { reset } from '../state/counter.action';
import { CounterInterface } from '../state/counter.state';

@Component({
  selector: 'app-counter-value',
  templateUrl: './counter-value.component.html',
  styleUrls: ['./counter-value.component.css']
})
export class CounterValueComponent implements OnInit, OnDestroy {
  counter: number = 0;
  counterSub!: Subscription;

  constructor(private store: Store<{counter: CounterInterface}>) {}
  
  ngOnInit(): void{
    this.counterSub = this.store.select('counter').subscribe((state) => {
      console.log('Counter called in action ....')
      this.counter = state.counter;
    })
  }

  ngOnDestroy(): void {
    if(this.counterSub) {
      this.store.dispatch(reset());
      this.counterSub.unsubscribe();
    }
  }


}
