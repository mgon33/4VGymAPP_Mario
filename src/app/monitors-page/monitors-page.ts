import { Component, computed, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/monitor-model';
import { Buscador } from '../buscador/buscador';
import { CarruselMonitores } from '../carrusel-monitores/carrusel-monitores';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [Buscador, CarruselMonitores, IconButton],
  selector: 'app-monitors-page',
  styleUrl: './monitors-page.scss',
  templateUrl: './monitors-page.html',
})
export class MonitorsPage {
  monitores = signal<MonitorModel[]>([]);
  filtro = signal('');

  monitoresFiltrados = computed(() =>
    this.monitores().filter(monitor => monitor.name.toLowerCase().includes(this.filtro().toLowerCase()))
  );

  private subscriptionUpdate: Subscription | null = null;

  constructor(private monitorService: MonitorService) { }

  ngOnInit() {
    this.loadMonitors();
    this.subscriptionUpdate = this.monitorService.changesOnMonitors.subscribe(() => {
      this.loadMonitors();
    });
  }

  ngOnDestroy() {
    this.subscriptionUpdate!.unsubscribe();
  }

  loadMonitors() {
    this.monitorService.getMonitors().subscribe({
      next: response => this.monitores.set(response),
      error: error => console.error('Error al cargar los monitores', error)
    });
  }

  deleteMonitor(monitor: MonitorModel) {
    this.monitorService.deleteMonitor(monitor.id!).subscribe({
      next: () => this.monitorService.notifyUpdateMonitors(null),
      error: error => alert(error.error?.description ?? 'No se ha podido borrar el monitor')
    });
  }
}