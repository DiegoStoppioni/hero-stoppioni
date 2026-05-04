import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroCard } from '../hero-card/hero-card';
import { HeroEdit } from '../hero-edit/hero-edit';
import { HeroService } from '../../services/hero-service';
import { Hero } from '../../models/hero.model';

@Component({
  selector: 'app-hero-list',
  standalone: true,
  imports: [HeroCard, HeroEdit, CommonModule],
  template: `
    <div class="app-container">
      <header class="main-header">
        <h1>🛡️ Hero Control Center</h1>
        <div class="stats">
          Missioni Concluse: <span>{{ heroService.missioniCompletate }}</span>
        </div>
      </header>

      <div class="layout">
        <aside class="sidebar">
          <app-hero-edit [hero]="heroService.eroeScelto$ | async"></app-hero-edit>
        </aside>
        
        <main class="grid">
          <app-hero-card 
            *ngFor="let h of (heroService.eroi$ | async)"
            [hero]="h"
            (onMissionDone)="markAsDone($event)"
            (click)="selectHero(h)">
          </app-hero-card>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .app-container { min-height: 100vh; background: #0f172a; color: white; padding: 2rem; font-family: sans-serif; }
    .main-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #1e293b; }
    .stats { background: #10b981; padding: 10px 20px; border-radius: 50px; font-weight: bold; box-shadow: 0 0 15px rgba(16, 185, 129, 0.4); }
    .layout { display: grid; grid-template-columns: 320px 1fr; gap: 2rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.5rem; }
    @media (max-width: 800px) { .layout { grid-template-columns: 1fr; } }
  `]
})
export class HeroList {
  constructor(public heroService: HeroService) {}

  markAsDone(eroe: Hero): void {
    this.heroService.markAsDone(eroe);
  }

  selectHero(eroe: Hero): void {
    this.heroService.selectHero(eroe);
  }
}
