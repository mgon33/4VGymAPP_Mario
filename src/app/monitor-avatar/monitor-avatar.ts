import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-monitor-avatar',
  styleUrl: './monitor-avatar.scss',
  templateUrl: './monitor-avatar.html',
})
export class MonitorAvatar {
  name = input.required<string>();
  photo = input('');
}