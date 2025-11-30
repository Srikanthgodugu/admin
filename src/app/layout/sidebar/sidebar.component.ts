import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  label: string;
  icon?: string;
  route?: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Input() isCollapsed = false;
  @Output() toggle = new EventEmitter<void>();
  
  menuItems: MenuItem[] = [
    {
      label: 'Add Employee',
      icon: 'bi-person-plus',
      route: '/add-employee'
    },
    {
      label: 'Projects',
      icon: 'bi-folder',
      route: '/projects'
    },
    {
      label: 'Users',
      icon: 'bi-people',
      route: '/users'
    },
    {
      label: 'Settings',
      icon: 'bi-gear',
      children: [
        { label: 'General', route: '/settings/general' },
        { label: 'Security', route: '/settings/security' },
        { label: 'Notifications', route: '/settings/notifications' }
      ]
    }
  ];

  toggleSidebar() {
    this.toggle.emit();
  }
}

