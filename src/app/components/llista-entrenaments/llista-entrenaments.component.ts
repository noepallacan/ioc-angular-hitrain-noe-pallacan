import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import type { Entrenament } from '../../models/entrenament.model';
import { TargetaEntrenamentComponent } from '../targeta-entrenament/targeta-entrenament.component';
import { ScrollingModule } from '@angular/cdk/scrolling';
@Component({
  selector: 'app-llista-entrenaments',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TargetaEntrenamentComponent, ScrollingModule],
  templateUrl: './llista-entrenaments.component.html',
  styleUrl: './llista-entrenaments.component.scss',
})
export class LlistaEntrenamentsComponent {
  @Input({ required: true }) entrenaments!: Entrenament[];

  @Output() entrenamentSeleccionat = new EventEmitter<Entrenament>();

  readonly alcadaFila = 200;

  trackById(_index: number, entrenament: Entrenament): string {
    return entrenament.id;
  }

  seleccionar(entrenament: Entrenament): void {
    this.entrenamentSeleccionat.emit(entrenament);
  }
}
