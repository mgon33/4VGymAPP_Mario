import { Component, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/monitor-model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-monitor',
  styleUrl: './formulario-monitor.scss',
  templateUrl: './formulario-monitor.html',
})
export class FormularioMonitor {
  monitor = input<MonitorModel>();
  cerrar = output<void>();
  error = signal('');

  monitorForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    telefono: new FormControl('', Validators.required)
  });

  constructor(private monitorService: MonitorService) { }

  ngOnInit() {
    const monitor = this.monitor();
    if (monitor) {
      this.monitorForm.setValue({ nombre: monitor.name, email: monitor.email, telefono: monitor.phone });
    }
  }

  get nombre() {
    return this.monitorForm.get('nombre');
  }

  get email() {
    return this.monitorForm.get('email');
  }

  get telefono() {
    return this.monitorForm.get('telefono');
  }

  guardar() {
    const datos = this.monitorForm.value;
    const monitor = new MonitorModel(
      datos.nombre ?? '',
      datos.email ?? '',
      datos.telefono ?? '',
      this.monitor()?.photo,
      this.monitor()?.id
    );

    const peticion = monitor.id
      ? this.monitorService.updateMonitor(monitor)
      : this.monitorService.addMonitor(monitor);

    peticion.subscribe({
      next: () => {
        this.monitorService.notifyUpdateMonitors(null);
        this.cerrar.emit();
      },
      error: error => this.error.set(error.error?.description ?? 'No se ha podido guardar el monitor')
    });
  }
}