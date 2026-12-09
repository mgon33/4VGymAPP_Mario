import { Component, input, output } from '@angular/core';
import { MonitorModel } from '../models/monitor-model';
import { MonitorAvatar } from '../monitor-avatar/monitor-avatar';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [MonitorAvatar, IconButton],
  selector: 'app-tarjeta-monitor',
  styleUrl: './tarjeta-monitor.scss',
  templateUrl: './tarjeta-monitor.html',
})
export class TarjetaMonitor {
  monitor = input.required<MonitorModel>();
  editar = output<MonitorModel>();
  borrar = output<MonitorModel>();
}