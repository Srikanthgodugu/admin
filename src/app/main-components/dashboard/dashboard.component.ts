import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <h1>Welcome to Dashboard</h1>
      <p>This is the main content area. Your sidebar and header are now visible.</p>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: var(--spacing-4xl);
    }
    
    h1 {
      color: var(--text-dark);
      margin-bottom: var(--spacing-lg);
    }
    
    p {
      color: var(--text-secondary);
      font-size: var(--font-size-lg);
    }
  `]
})
export class DashboardComponent {
}

