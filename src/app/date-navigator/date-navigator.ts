import { Component, computed, input, output } from '@angular/core';
import { IconButton } from '../icon-button/icon-button';
import { MESES } from '../meses';

@Component({
  imports: [IconButton],
  selector: 'app-date-navigator',
  styleUrl: './date-navigator.scss',
  templateUrl: './date-navigator.html',
})
export class DateNavigator {
  date = input.required<Date>();
  dateChange = output<Date>();

  dateText = computed(() => {
    const date = this.date();
    return `${date.getDate()} ${MESES[date.getMonth()]} ${date.getFullYear()}`;
  });

  moveDays(days: number) {
    const newDate = new Date(this.date());
    newDate.setDate(newDate.getDate() + days);
    this.dateChange.emit(newDate);
  }
}