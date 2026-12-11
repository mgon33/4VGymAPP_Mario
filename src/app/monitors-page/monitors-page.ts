import { Component, computed, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/monitor-model';
import { Buscador } from '../buscador/buscador';
import { CarruselMonitores } from '../carrusel-monitores/carrusel-monitores';
import { IconButton } from '../icon-button/icon-button';
import { Modal } from '../modal/modal';
import { FormularioMonitor } from '../formulario-monitor/formulario-monitor';

@Component({
  imports: [Buscador, CarruselMonitores, IconButton, Modal, FormularioMonitor],
  selector: 'app-monitors-page',
  styleUrl: './monitors-page.scss',
  templateUrl: './monitors-page.html',
})
export class MonitorsPage {
  monitores = signal<MonitorModel[]>([]);
  filtro = signal('');

  formularioAbierto = signal(false);
  monitorSeleccionado = signal<MonitorModel | undefined>(undefined);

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

  abrirFormulario(monitor?: MonitorModel) {
    this.monitorSeleccionado.set(monitor);
    this.formularioAbierto.set(true);
  }

  cerrarFormulario() {
    this.formularioAbierto.set(false);
  }
}