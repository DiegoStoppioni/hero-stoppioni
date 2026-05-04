import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Hero } from '../models/hero.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HeroService {
  // ATTENZIONE: CrudCrud richiede un ID nella URL e il nome della risorsa (es. /heroes)
  private urlApi = 'https://crudcrud.com/api/b04c351ee08648b787c7b917b065f2df/heroes';

  private listaEroiSubject = new BehaviorSubject<Hero[]>([]);
  eroi$ = this.listaEroiSubject.asObservable();

  private eroeSelezionatoSubject = new BehaviorSubject<Hero>(this.creaEroeVuoto());
  eroeScelto$ = this.eroeSelezionatoSubject.asObservable();

  constructor(private http: HttpClient) {
    this.aggiornaLista();
  }

  aggiornaLista() {
    this.http.get<Hero[]>(this.urlApi).subscribe(dati => this.listaEroiSubject.next(dati));
  }

  saveHero(eroe: Hero) {
    if (!eroe._id) {
      this.http.post<Hero>(this.urlApi, eroe).subscribe(() => this.aggiornaLista());
    } else {
      const { _id, ...corpoDati } = eroe;
      this.http.put(`${this.urlApi}/${_id}`, corpoDati).subscribe(() => this.aggiornaLista());
    }
    this.resetSelectedHero();
  }

  markAsDone(eroe: Hero) {
    if (eroe._id) {
      const { _id, ...corpo } = { ...eroe, completata: true };
      this.http.put(`${this.urlApi}/${_id}`, corpo).subscribe(() => this.aggiornaLista());
    }
  }

  selectHero(eroe: Hero) {
    this.eroeSelezionatoSubject.next({ ...eroe });
  }

  resetSelectedHero() {
    this.eroeSelezionatoSubject.next(this.creaEroeVuoto());
  }

  private creaEroeVuoto(): Hero {
    return { nome: "", potere: "", completata: false };
  }

// Aggiungi questo getter dentro la classe HeroService
get missioniCompletate(): number {
  return this.listaEroiSubject.value.filter(h => h.completata).length;
}


}
