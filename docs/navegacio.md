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
- Administració (pendent)
- Inici de sessió

He utilitzat RouterLink per navegar entre les diferents pàgines
i RouterLinkActive per identificar visualment la ruta activa.

### Credencials simulades

- Usuari: qualsevol nom de 3 caràcters com a mínim.
- Contrasenya: `ioc2026`.
