import { Component, inject, type OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';

import { EntrenamentsService } from '../../services/entrenaments.service';
import { LlistaEntrenamentsComponent } from '../../components/llista-entrenaments/llista-entrenaments.component';
import { FiltresEntrenamentsComponent } from '../../components/filtres-entrenaments/filtres-entrenaments.component';
import { FormulariNouEntrenamentComponent } from '../../components/formulari-nou-entrenament/formulari-nou-entrenament.component';
import type { Entrenament, FiltresEntrenament } from '../../models/entrenament.model';

@Component({
  selector: 'app-cataleg-page',
  imports: [
    DatePipe,
    LlistaEntrenamentsComponent,
    FiltresEntrenamentsComponent,
    FormulariNouEntrenamentComponent,
  ],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss',
})
export class CatalegPageComponent implements OnInit {
  private readonly entrenamentsService = inject(EntrenamentsService);
  entrenamentSeleccionat: Entrenament | null = null;

  // Demana la primera càrrega
  ngOnInit(): void {
    this.entrenamentsService.carregarTot();
  }

  // Envia els filtres del formulari al servei
  aplicarFiltres(filtres: FiltresEntrenament): void {
    this.entrenamentSeleccionat = null;
    this.entrenamentsService.cercar(filtres);
  }

  // Mostra el detall de l'entrenament clicat
  mostrarDetall(entrenament: Entrenament): void {
    this.entrenamentSeleccionat = entrenament;
  }
}
