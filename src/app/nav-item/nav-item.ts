import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-item',
  styleUrl: './nav-item.scss',
  templateUrl: './nav-item.html',
})
export class NavItem {
  label = input.required<string>();
  icon = input.required<string>();
  route = input.required<string>();
}
