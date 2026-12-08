import { Component, output } from '@angular/core';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [IconButton],
  selector: 'app-bloque-libre',
  styleUrl: './bloque-libre.scss',
  templateUrl: './bloque-libre.html',
})
export class BloqueLibre {
  anadir = output<void>();
}