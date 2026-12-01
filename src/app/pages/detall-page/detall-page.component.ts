import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import type { Entrenament } from '../../models/entrenament.model';
import { EntrenamentsService } from '../../services/entrenaments.service';

type Pestanya = 'descripcio' | 'dades';

interface EstatDetall {
  carregant: boolean;
  entrenament?: Entrenament;
  error?: string;
}

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-detall-page',
  styleUrl: './detall-page.component.scss',
  templateUrl: './detall-page.component.html',
})
export class DetallPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly entrenamentsService = inject(EntrenamentsService);

  // Llegeix la pestanya activa de la URL
  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(
      map((params): Pestanya => (params.get('tab') === 'dades' ? 'dades' : 'descripcio')),
    ),
    { initialValue: 'descripcio' as Pestanya },
  );

  // Carrega l'entrenament a partir del seu identificador
  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) =>
        this.entrenamentsService.obtenirPerId(id).pipe(
          map((entrenament): EstatDetall => ({
            carregant: false,
            entrenament,
          })),
          catchError(() =>
            of<EstatDetall>({
              carregant: false,
              error: "No s'ha trobat cap entrenament amb aquest identificador.",
            }),
          ),
          startWith<EstatDetall>({ carregant: true }),
        ),
      ),
    ),
    { initialValue: { carregant: true } as EstatDetall },
  );

  // Canvia la pestanya sense perdre l'id
  canviaPestanya(tab: Pestanya): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  // Torna a la pàgina del catàleg
  tornaAlCataleg(): void {
    this.router.navigate(['/cataleg']);
  }
}
