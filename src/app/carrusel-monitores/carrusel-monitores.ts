import { Component, computed, input, output, signal } from '@angular/core';
import { MonitorModel } from '../models/monitor-model';
import { TarjetaMonitor } from '../tarjeta-monitor/tarjeta-monitor';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [TarjetaMonitor, IconButton],
  selector: 'app-carrusel-monitores',
  styleUrl: './carrusel-monitores.scss',
  templateUrl: './carrusel-monitores.html',
})
export class CarruselMonitores {
  monitores = input.required<MonitorModel[]>();
  editarMonitor = output<MonitorModel>();
  borrarMonitor = output<MonitorModel>();

  visiblesPorPagina = 3;
  inicio = signal(0);

  ultimoInicio = computed(() => Math.max(0, this.monitores().length - this.visiblesPorPagina));
  posicion = computed(() => Math.min(this.inicio(), this.ultimoInicio()));
  visibles = computed(() => this.monitores().slice(this.posicion(), this.posicion() + this.visiblesPorPagina));

  mover(pasos: number) {
    const nuevaPosicion = this.posicion() + pasos;
    this.inicio.set(Math.min(Math.max(nuevaPosicion, 0), this.ultimoInicio()));
  }
}