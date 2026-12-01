import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, distinctUntilChanged } from 'rxjs';

import { EntrenamentsService } from '../../services/entrenaments.service';
import { LlistaEntrenamentsComponent } from '../../components/llista-entrenaments/llista-entrenaments.component';
import { FiltresEntrenamentsComponent } from '../../components/filtres-entrenaments/filtres-entrenaments.component';
import { FormulariNouEntrenamentComponent } from '../../components/formulari-nou-entrenament/formulari-nou-entrenament.component';
import type { Entrenament, FiltresEntrenament } from '../../models/entrenament.model';

@Component({
  selector: 'app-cataleg-page',
  imports: [
    LlistaEntrenamentsComponent,
    FiltresEntrenamentsComponent,
    FormulariNouEntrenamentComponent,
  ],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss',
})
export class CatalegPageComponent {
  private readonly entrenamentsService = inject(EntrenamentsService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // Filtres actuals recuperats de la URL
  readonly filtresActuals = signal<FiltresEntrenament>({
    text: '',
    categoria: 'Totes',
  });

  constructor() {
    this.route.queryParamMap
      .pipe(
        map((params): FiltresEntrenament => ({
          text: params.get('terme') ?? '',
          categoria: this.normalitzarCategoria(params.get('categoria')),
        })),
        distinctUntilChanged(
          (anterior, actual) =>
            anterior.text === actual.text && anterior.categoria === actual.categoria,
        ),
        takeUntilDestroyed(),
      )
      .subscribe((filtres) => {
        this.filtresActuals.set(filtres);
        this.entrenamentsService.cercar(filtres);
      });
  }

  // Envia els filtres del formulari al servei
  aplicarFiltres(filtres: FiltresEntrenament): void {
    const actuals = this.filtresActuals();

    if (filtres.text === actuals.text && filtres.categoria === actuals.categoria) {
      this.entrenamentsService.cercar(filtres);
      return;
    }

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        terme: filtres.text || null,
        categoria: filtres.categoria === 'Totes' ? null : filtres.categoria,
      },
      queryParamsHandling: 'merge',
    });
  }

  // Mostra el detall de l'entrenament clicat
  mostrarDetall(entrenament: Entrenament): void {
    this.router.navigate(['/entrenaments', entrenament.id], {
      queryParams: { tab: 'descripcio' },
    });
  }

  // Comprova que la categoria de la URL sigui vàlida
  private normalitzarCategoria(categoria: string | null): FiltresEntrenament['categoria'] {
    switch (categoria) {
      case 'Boxa':
      case 'Running':
      case 'Hibrid':
      case 'Força':
        return categoria;

      default:
        return 'Totes';
    }
  }
}
