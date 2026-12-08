import { Component, signal } from '@angular/core';
import { DateNavigator } from '../date-navigator/date-navigator';
import { BloqueActividad } from '../bloque-actividad/bloque-actividad';
import { ActivityService } from '../services/activity-service';
import { ActivityModel } from '../models/activity-model';

@Component({
  imports: [DateNavigator, BloqueActividad],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage {
  selectedDate = signal(new Date());
  activities = signal<ActivityModel[]>([]);

  slots = [
    { start: '10:00', end: '11:30' },
    { start: '13:30', end: '15:00' },
    { start: '17:30', end: '19:00' },
  ];

  constructor(private activityService: ActivityService) { }

  ngOnInit() {
    this.loadActivities();
  }

  loadActivities() {
    this.activityService.getActivities(this.selectedDate()).subscribe({
      next: response => this.activities.set(response),
      error: error => console.error('Error al cargar las actividades', error)
    });
  }

  changeDate(date: Date) {
    this.selectedDate.set(date);
    this.loadActivities();
  }

  activityAt(start: string): ActivityModel | undefined {
    return this.activities().find(activity => activity.date_start.substring(11, 16) === start);
  }
}