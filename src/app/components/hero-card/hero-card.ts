import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Hero } from '../../models/hero.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" [class.completed]="hero.completata">
      <div class="badge" *ngIf="hero.completata">CONCLUSA</div>
      <h3>Nome: {{ hero.nome }}</h3>
      <p>Potere: <span>{{ hero.potere }}</span></p>
      <button *ngIf="!hero.completata" (click)="onMissionDone.emit(hero); $event.stopPropagation()">
        Chiudi Missione
      </button>
    </div>
  `,
  styles: [`
    .card { background: #1e293b; border: 1px solid #334155; padding: 20px; border-radius: 12px; position: relative; transition: 0.3s; cursor: pointer; }
    .card:hover { border-color: #3b82f6; transform: translateY(-5px); }
    .card.completed { background: #064e3b; border-color: #10b981; opacity: 0.8; }
    .badge { position: absolute; top: 10px; right: 10px; background: #10b981; font-size: 0.6rem; padding: 3px 8px; border-radius: 4px; }
    h3 { margin: 0; font-size: 1.2rem; }
    p span { color: #94a3b8; }
    button { width: 100%; margin-top: 15px; background: #3b82f6; color: white; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }
    button:hover { background: #2563eb; }
  `]
})
export class HeroCard {
  @Input() hero!: Hero;
  @Output() onMissionDone = new EventEmitter<Hero>();
}
