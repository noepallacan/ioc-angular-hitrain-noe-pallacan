import { Component, OnInit, inject } from '@angular/core';
import { EstadistiquesCatalegComponent } from '../../components/estadistiques-cataleg/estadistiques-cataleg.component';
import { EntrenamentsService } from '../../services/entrenaments.service';

@Component({
  imports: [EstadistiquesCatalegComponent],
  selector: 'app-estadistiques-page',
  styleUrl: './estadistiques-page.component.scss',
  templateUrl: './estadistiques-page.component.html',
})
export class EstadistiquesPageComponent implements OnInit {
  readonly entrenamentsService = inject(EntrenamentsService);

  ngOnInit(): void {
    this.entrenamentsService.carregarTot();
  }
}
