import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-icon-button',
  styleUrl: './icon-button.scss',
  templateUrl: './icon-button.html',
})
export class IconButton {
  icon = input.required<string>();
  size = input<'small' | 'large'>('small');
  clicked = output<void>();
}