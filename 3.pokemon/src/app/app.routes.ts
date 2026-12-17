import { Routes } from '@angular/router';
import { HomeSection } from './sections/home-section/home-section';
import { PokemonSection } from './sections/pokemon-section/pokemon-section';
import { PokedexSection } from './sections/pokedex-section/pokedex-section';
import { CommunitySection } from './sections/community-section/community-section';
import { Error404Section } from './sections/error404-section/error404-section';

export const routes: Routes = [
    { path: "home", component: HomeSection},
    { path: "pokemon", component: PokemonSection},
    { path: "pokedex", component: PokedexSection},
    { path: "community", component: CommunitySection},
    { path: "**", redirectTo: "home", pathMatch: "full" }
];
