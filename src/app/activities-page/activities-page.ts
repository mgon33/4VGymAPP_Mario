import { Component, signal } from '@angular/core';
import { DateNavigator } from '../date-navigator/date-navigator';

@Component({
  imports: [DateNavigator],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage {
  selectedDate = signal(new Date());
}