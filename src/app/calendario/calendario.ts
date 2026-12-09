import { Component, computed, input, output, signal } from '@angular/core';
import { IconButton } from '../icon-button/icon-button';
import { MESES } from '../meses';

@Component({
  imports: [IconButton],
  selector: 'app-calendario',
  styleUrl: './calendario.scss',
  templateUrl: './calendario.html',
})
export class Calendario {
  fecha = input.required<Date>();
  fechaChange = output<Date>();

  diasSemana = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  desplazamientoMes = signal(0);

  mes = computed(() => {
    const fecha = this.fecha();
    return new Date(fecha.getFullYear(), fecha.getMonth() + this.desplazamientoMes(), 1);
  });

  tituloMes = computed(() => `${MESES[this.mes().getMonth()]} ${this.mes().getFullYear()}`);

  dias = computed(() => {
    const mes = this.mes();
    const huecos = (mes.getDay() + 6) % 7;
    const totalDias = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
    const dias: (Date | null)[] = Array(huecos).fill(null);
    for (let dia = 1; dia <= totalDias; dia++) {
      dias.push(new Date(mes.getFullYear(), mes.getMonth(), dia));
    }
    return dias;
  });

  cambiarMes(meses: number) {
    this.desplazamientoMes.set(this.desplazamientoMes() + meses);
  }

  esSeleccionado(dia: Date): boolean {
    return dia.toDateString() === this.fecha().toDateString();
  }

  seleccionar(dia: Date) {
    this.desplazamientoMes.set(0);
    this.fechaChange.emit(dia);
  }
}