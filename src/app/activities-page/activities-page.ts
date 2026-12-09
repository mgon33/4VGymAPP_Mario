import { Component, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { DateNavigator } from '../date-navigator/date-navigator';
import { BloqueActividad } from '../bloque-actividad/bloque-actividad';
import { ActivityService } from '../services/activity-service';
import { ActivityModel } from '../models/activity-model';
import { Modal } from '../modal/modal';
import { FormularioActividad } from '../formulario-actividad/formulario-actividad';
import { Calendario } from '../calendario/calendario';

@Component({
  imports: [DateNavigator, BloqueActividad, Modal, FormularioActividad, Calendario],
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

  bloqueSeleccionado = signal<{ start: string, end: string } | null>(null);
  actividadSeleccionada = signal<ActivityModel | undefined>(undefined);

  private subscriptionUpdate: Subscription | null = null;

  constructor(private activityService: ActivityService) { }

  ngOnInit() {
    this.loadActivities();
    this.subscriptionUpdate = this.activityService.changesOnActivities.subscribe(() => {
      this.loadActivities();
    });
  }

  ngOnDestroy() {
    this.subscriptionUpdate!.unsubscribe();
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

  deleteActivity(activity: ActivityModel) {
    const hour = activity.date_start.substring(11, 16);
    if (!confirm(`¿Seguro que quieres borrar ${activity.activity_type.name} de las ${hour}?`)) {
      return;
    }
    this.activityService.deleteActivity(activity.id).subscribe({
      next: () => this.activityService.notifyUpdateActivities(null),
      error: error => alert(error.error?.description ?? 'No se ha podido borrar la actividad')
    });
  }

  abrirFormulario(bloque: { start: string, end: string }, actividad?: ActivityModel) {
    this.bloqueSeleccionado.set(bloque);
    this.actividadSeleccionada.set(actividad);
  }

  cerrarFormulario() {
    this.bloqueSeleccionado.set(null);
  }
}