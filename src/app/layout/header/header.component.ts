import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Output() menuToggle = new EventEmitter<void>();
  isMenuOpen = false;
  user = {
    name: 'Admin User',
    email: 'admin@example.com',
    avatar: null
  };

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  onMenuToggle() {
    this.menuToggle.emit();
  }

  logout() {
    // Add logout logic here
    console.log('Logout clicked');
  }
}

