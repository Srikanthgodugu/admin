import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { MenuService, MenuItem } from '../../services/menu.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  @Input() isCollapsed = false;
  @Output() toggle = new EventEmitter<void>();
  
  menuItems: MenuItem[] = [];
  expandedItems: Set<string> = new Set();

  constructor(
    private menuService: MenuService,
    private router: Router
  ) {}

  ngOnInit() {
    this.menuItems = this.menuService.getMenuItems();
    this.checkActiveRoutes();
    
    // Auto-expand parent menus when route changes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.checkActiveRoutes();
      });
  }

  checkActiveRoutes() {
    const currentUrl = this.router.url;
    this.menuItems.forEach(item => {
      if (item.children) {
        const hasActiveChild = item.children.some(child => 
          child.route && currentUrl.includes(child.route)
        );
        if (hasActiveChild) {
          this.expandedItems.add(item.label);
        }
      }
    });
  }

  toggleSidebar() {
    this.toggle.emit();
  }

  toggleSubmenu(item: MenuItem) {
    if (item.children && item.children.length > 0) {
      if (this.expandedItems.has(item.label)) {
        this.expandedItems.delete(item.label);
      } else {
        this.expandedItems.add(item.label);
      }
    }
  }

  isExpanded(item: MenuItem): boolean {
    return this.expandedItems.has(item.label);
  }

  hasActiveChild(item: MenuItem): boolean {
    if (!item.children) return false;
    const currentUrl = this.router.url;
    return item.children.some(child => 
      child.route && currentUrl.includes(child.route)
    );
  }

  getCurrentDateTime(): string {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      month: '2-digit', 
      day: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    };
    return now.toLocaleString('en-US', options) + ' EST';
  }
}

