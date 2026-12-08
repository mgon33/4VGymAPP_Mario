import { Component, computed, input, output } from '@angular/core';
import { ActivityModel } from '../models/activity-model';
import { MonitorAvatar } from '../monitor-avatar/monitor-avatar';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [MonitorAvatar, IconButton],
  selector: 'app-activity-card',
  styleUrl: './activity-card.scss',
  templateUrl: './activity-card.html',
})
export class ActivityCard {
  activity = input.required<ActivityModel>();
  editActivity = output<ActivityModel>();
  deleteActivity = output<ActivityModel>();

  typeIcons: Record<string, string> = {
    BodyPump: 'fitness_center',
    Spinning: 'directions_bike',
    Pilates: 'self_improvement',
  };

  typeIcon = computed(() => this.typeIcons[this.activity().activity_type.name] ?? 'exercise');
}