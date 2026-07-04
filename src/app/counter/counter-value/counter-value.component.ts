import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscriber, Subscription } from 'rxjs';

@Component({
  selector: 'app-counter-value',
  templateUrl: './counter-value.component.html',
  styleUrls: ['./counter-value.component.css']
})
export class CounterValueComponent implements OnInit, OnDestroy {
  counter: number = 0;
  counterSub!: Subscription;

  constructor(private store: Store<{counter: {counter: number}}>) {}
  
  ngOnInit(): void{
    this.counterSub = this.store.select('counter').subscribe((state) => {
      this.counter = state.counter;
    })
  }

  ngOnDestroy(): void {
    if(this.counterSub) {
      this.counterSub.unsubscribe();
    }
  }


}
