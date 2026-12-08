import { Component, input, output } from '@angular/core';
import { ActivityModel } from '../models/activity-model';
import { ActivityCard } from '../activity-card/activity-card';
import { BloqueLibre } from '../bloque-libre/bloque-libre';

@Component({
  imports: [ActivityCard, BloqueLibre],
  selector: 'app-bloque-actividad',
  styleUrl: './bloque-actividad.scss',
  templateUrl: './bloque-actividad.html',
})
export class BloqueActividad {
  inicio = input.required<string>();
  fin = input.required<string>();
  actividad = input<ActivityModel>();
  anadirActividad = output<string>();
  editarActividad = output<ActivityModel>();
  borrarActividad = output<ActivityModel>();
}