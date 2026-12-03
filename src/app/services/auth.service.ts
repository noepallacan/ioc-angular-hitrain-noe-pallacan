import { Service, computed, signal } from '@angular/core';

export interface Usuari {
  nom: string;
  rol: 'admin';
}

const CLAU_STORAGE = 'hitrain-usuari';
const CONTRASENYA_SIMULACIO = 'ioc2026';

@Service()
export class AuthService {
  private readonly usuariSignal = signal<Usuari | null>(this.llegirSessio());

  // Usuari actual (null si no hi ha sessió)
  readonly usuari = this.usuariSignal.asReadonly();

  // Cert si hi ha sessió iniciada
  readonly autenticat = computed(() => this.usuariSignal() !== null);

  // Autenticació simulada
  inicia(nom: string, contrasenya: string): boolean {
    const nomNet = nom.trim();

    if (nomNet.length < 3 || contrasenya !== CONTRASENYA_SIMULACIO) {
      return false;
    }

    const usuari: Usuari = {
      nom: nomNet,
      rol: 'admin',
    };

    this.usuariSignal.set(usuari);
    this.desarSessio(usuari);

    return true;
  }

  // Tanca la sessió actual
  close(): void {
    this.usuariSignal.set(null);
    this.desarSessio(null);
  }

  // Recupera la sessió desada
  private llegirSessio(): Usuari | null {
    try {
      const desat = localStorage.getItem(CLAU_STORAGE);

      return desat ? (JSON.parse(desat) as Usuari) : null;
    } catch {
      return null;
    }
  }

  // Desa o elimina la sessió
  private desarSessio(usuari: Usuari | null): void {
    try {
      if (usuari) {
        localStorage.setItem(CLAU_STORAGE, JSON.stringify(usuari));
      } else {
        localStorage.removeItem(CLAU_STORAGE);
      }
    } catch {
      // Sense persistència, la sessió es manté en memòria
    }
  }
}
