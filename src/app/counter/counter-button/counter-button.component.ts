import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-counter-button',
  templateUrl: './counter-button.component.html',
  styleUrls: ['./counter-button.component.css']
})
export class CounterButtonComponent {

  @Output() counterEmission = new EventEmitter<string>();

  public emission(value: string) {
    this.counterEmission.emit(value);
  }
}
