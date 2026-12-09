import { Component, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-buscador',
  styleUrl: './buscador.scss',
  templateUrl: './buscador.html',
})
export class Buscador {
  buscar = output<string>();
  busqueda = new FormControl('');
}