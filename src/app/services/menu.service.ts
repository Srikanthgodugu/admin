import { Injectable } from '@angular/core';

export interface MenuItem {
  label: string;
  icon?: string;
  route?: string;
  children?: MenuItem[];
  expanded?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  
  constructor() { }

  getMenuItems(): MenuItem[] {
    return [
      {
        label: 'Dashboard',
        icon: 'bi-speedometer2',
        route: '/dashboard'
      },
      {
        label: 'Materials',
        icon: 'bi-box-seam',
        children: [
          {
            label: 'Iron',
            route: '/materials/iron'
          },
          {
            label: 'Cement',
            route: '/materials/cement'
          },
          {
            label: 'Bricks',
            route: '/materials/bricks'
          },
          {
            label: 'Stone',
            route: '/materials/stone'
          }
        ]
      }
    ];
  }
}

