import { Component, input, output, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivityTypeService } from '../services/activity-type-service';
import { MonitorService } from '../services/monitor-service';
import { ActivityService } from '../services/activity-service';
import { ActivityTypeModel } from '../models/activity-type-model';
import { MonitorModel } from '../models/monitor-model';
import { ActivityModel } from '../models/activity-model';
import { ActivityNewModel } from '../models/activity-new-model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-actividad',
  styleUrl: './formulario-actividad.scss',
  templateUrl: './formulario-actividad.html',
})
export class FormularioActividad {
  fecha = input.required<Date>();
  inicio = input.required<string>();
  fin = input.required<string>();
  actividad = input<ActivityModel>();
  cerrar = output<void>();

  tipos = signal<ActivityTypeModel[]>([]);
  monitores = signal<MonitorModel[]>([]);
  controlesMonitores = signal<FormControl<string | null>[]>([]);
  error = signal('');

  actividadForm = new FormGroup({
    tipo: new FormControl('', Validators.required)
  });

  constructor(private activityTypeService: ActivityTypeService,
              private monitorService: MonitorService,
              private activityService: ActivityService) { }

  ngOnInit() {
    this.activityTypeService.getActivityTypes().subscribe({
      next: response => this.tipos.set(response),
      error: error => console.error('Error al cargar los tipos de actividad', error)
    });
    this.monitorService.getMonitors().subscribe({
      next: response => this.monitores.set(response),
      error: error => console.error('Error al cargar los monitores', error)
    });

    const actividad = this.actividad();
    if (actividad) {
      this.actividadForm.controls.tipo.setValue(String(actividad.activity_type.id));
      this.crearControlesMonitores(actividad.monitors.map(monitor => String(monitor.id)));
    }
  }

  crearControlesMonitores(valores: string[]) {
    this.controlesMonitores.set(valores.map(valor => new FormControl(valor, Validators.required)));
  }

  cambiarTipo() {
    const tipo = this.tipos().find(tipo => tipo.id === Number(this.actividadForm.value.tipo));
    const numeroMonitores = tipo ? tipo['number-monitors'] : 0;
    this.crearControlesMonitores(Array(numeroMonitores).fill(''));
    this.error.set('');
  }

  formularioValido(): boolean {
    return this.actividadForm.valid && this.controlesMonitores().every(control => control.valid);
  }

  guardar() {
    const idsMonitores = this.controlesMonitores().map(control => Number(control.value));
    if (new Set(idsMonitores).size !== idsMonitores.length) {
      this.error.set('No se puede repetir un monitor');
      return;
    }

    const dia = formatDate(this.fecha(), 'yyyy-MM-dd', 'en-US');
    const nuevaActividad = new ActivityNewModel(
      Number(this.actividadForm.value.tipo),
      idsMonitores,
      `${dia}T${this.inicio()}:00`,
      `${dia}T${this.fin()}:00`,
      this.actividad()?.id
    );

    const peticion = nuevaActividad.id
      ? this.activityService.updateActivity(nuevaActividad)
      : this.activityService.addActivity(nuevaActividad);

    peticion.subscribe({
      next: () => {
        this.activityService.notifyUpdateActivities(null);
        this.cerrar.emit();
      },
      error: error => this.error.set(error.error?.description ?? 'No se ha podido guardar la actividad')
    });
  }
}