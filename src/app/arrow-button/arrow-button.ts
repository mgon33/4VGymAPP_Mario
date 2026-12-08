import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-arrow-button',
  styleUrl: './arrow-button.scss',
  templateUrl: './arrow-button.html',
})
export class ArrowButton {
  direction = input.required<'left' | 'right'>();
  clicked = output<void>();
}