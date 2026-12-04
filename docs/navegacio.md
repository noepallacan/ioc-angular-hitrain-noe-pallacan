# Navegació i arquitectura

## Mapa de rutes

| Ruta                     | Component                             | Càrrega              | Protecció       | Paràmetres                              |
| ------------------------ | ------------------------------------- | -------------------- | --------------- | --------------------------------------- |
| `/`                      | Redirecció a `/cataleg`               | -                    | -               | -                                       |
| `/cataleg`               | `CatalegPageComponent`                | `loadComponent`      | Pública         | `?terme=&categoria=`                    |
| `/entrenaments/:id`      | `DetallPageComponent`                 | `loadComponent`      | Pública         | `:id`, `?tab=descripcio` o `?tab=dades` |
|                          | `/login`                              | `LoginPageComponent` | `loadComponent` | Pública                                 | `?returnUrl=` |
| `/admin` -> `/admin/nou` | `ADMIN_ROUTES` / `AdminPageComponent` | `loadChildren`       | `authGuard`     | -                                       |
| `/estadistiques`         | `EstadistiquesPageComponent`          | `loadComponent`      | Pública         | -                                       |
| `**`                     | Redirecció a `/cataleg`               | -                    | -               | -                                       |

## Navegació principal

La navegació principal està formada per quatre destinacions:

- Catàleg
- Estadístiques
- Administració
- Inici de sessió

He utilitzat RouterLink per navegar entre les diferents pàgines
i RouterLinkActive per identificar visualment la ruta activa.

## Ruta protegida i credencials

- Ruta protegida: `/admin/nou`.
- Guard: `src/app/guards/auth.guard.ts` (`CanActivateFn` amb `returnUrl`).
- Servei: `src/app/services/auth.service.ts` (signals i localStorage).

### Credencials simulades

- Usuari: qualsevol nom de 3 caràcters com a mínim.
- Contrasenya: `ioc2026`.

## Mapa de carpetes

```text
ioc-angular-hitrain-noe-pallacan/
├── docs/
│   ├── formularis.md
│   ├── models.md
│   ├── navegacio.md
│   └── serveis.md
├── src/
│   ├── app/
│   │   ├── adaptadors/
│   │   ├── components/
│   │   │   ├── etiqueta-entrenament/
│   │   │   ├── filtres-entrenaments/
│   │   │   ├── formulari-nou-entrenament/
│   │   │   ├── llista-entrenaments/
│   │   │   └── targeta-entrenament/
│   │   ├── features/
│   │   │   └── admin/
│   │   │       ├── admin-page/
│   │   │       └── admin.routes.ts
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   ├── models/
│   │   ├── pages/
│   │   │   ├── cataleg-page/
│   │   │   ├── detall-page/
│   │   │   ├── estadistiques-page/
│   │   │   └── login-page/
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── entrenaments.service.ts
│   │   │   └── historial-cerques.service.ts
│   │   ├── validadors/
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   └── environments/
├── tools/
│   └── api/
│       └── cataleg.json
└── README.md
```

He separat les carpetes segons la seva responsabilitat.
La secció d'administració disposa del seu propi mapa de rutes
dins de `features/admin/`.

## Decisions de rendiment

- Càrrega diferida de les pàgines amb `loadComponent`.
- Càrrega diferida de la secció d'administració amb `loadChildren`.
- Preloading amb `withPreloading(PreloadAllModules)`.
- `OnPush` a `LlistaEntrenamentsComponent`,
  `TargetaEntrenamentComponent` i `EstadistiquesCatalegComponent`.
- Virtualització amb Angular CDK i `cdk-virtual-scroll-viewport`.
- `@defer (on viewport)` per al component d'estadístiques.
