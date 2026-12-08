import { Component, computed, input, output } from '@angular/core';
import { ArrowButton } from '../arrow-button/arrow-button';

@Component({
  imports: [ArrowButton],
  selector: 'app-date-navigator',
  styleUrl: './date-navigator.scss',
  templateUrl: './date-navigator.html',
})
export class DateNavigator {
  date = input.required<Date>();
  dateChange = output<Date>();

  months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  dateText = computed(() => {
    const date = this.date();
    return `${date.getDate()} ${this.months[date.getMonth()]} ${date.getFullYear()}`;
  });

  moveDays(days: number) {
    const newDate = new Date(this.date());
    newDate.setDate(newDate.getDate() + days);
    this.dateChange.emit(newDate);
  }
}