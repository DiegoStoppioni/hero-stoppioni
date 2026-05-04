import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Hero } from '../../models/hero.model';
import { HeroService } from '../../services/hero-service';

@Component({
  selector: 'app-hero-edit',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="form-container">
      <div class="input-group">
        <input [(ngModel)]="eroeLocale.nome" name="nome" placeholder=" " id="nome" />
        <label for="nome">Nome Eroe</label>
      </div>

      <div class="input-group">
        <input [(ngModel)]="eroeLocale.potere" name="potere" placeholder=" " id="potere" />
        <label for="potere">Superpotere</label>
      </div>

      <div class="actions">
        <button class="btn-save" (click)="saveHero()">Salva</button>
        <button class="btn-reset" (click)="resetForm()">Reset</button>
      </div>
    </div>
  `,
  styleUrl: './hero-edit.css' // Assicurati che il nome del file coincida
})
export class HeroEdit implements OnChanges {
  @Input() hero: Hero | null = null;
  eroeLocale: Hero = { nome: "", potere: "", completata: false };

  constructor(private heroService: HeroService) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['hero'] && this.hero) {
      this.eroeLocale = { ...this.hero };
    }
  }

  saveHero() {
    if (this.eroeLocale.nome.trim()) {
      this.heroService.saveHero(this.eroeLocale);
    }
  }

  resetForm() {
    this.eroeLocale = { nome: "", potere: "", completata: false };
    this.heroService.resetSelectedHero();
  }
}
