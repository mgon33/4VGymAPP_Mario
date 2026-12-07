import { Component } from '@angular/core';
import { NavItem } from '../nav-item/nav-item';

@Component({
  imports: [NavItem],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.scss',
  templateUrl: './nav-bar.html',
})
export class NavBar {
  options = [
    { label: 'Actividades', icon: 'calendar_clock', route: '/actividades' },
    { label: 'Monitores', icon: 'person', route: '/monitores' },
  ];
}