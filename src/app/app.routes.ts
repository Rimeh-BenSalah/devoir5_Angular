import { Routes } from '@angular/router';
import { Livres } from './livres/livres';
import { AddLivre } from './add-livre/add-livre';
import { UpdateLivre } from './update-livre/update-livre';
import { RechercheParTheme } from './recherche-par-theme/recherche-par-theme';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';

export const routes: Routes = [
    {path: "livres", component : Livres},
    {path: "add-livre", component : AddLivre},
    {path: "", redirectTo: "livres", pathMatch: "full"},
    {path: "updateLivre/:id",  component: UpdateLivre},
    {path: "rechercheParTheme",  component: RechercheParTheme},
    {path: "rechercheParNom",  component: RechercheParNom}
];
