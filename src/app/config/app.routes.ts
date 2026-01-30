import { Routes } from '@angular/router';
import { Home } from '../pages/home/home';
import { Game } from '../pages/game/game';
import { Ranking } from '../pages/ranking/ranking';

export const routes: Routes = [
    { path: "", component: Home },
    { path: "game", component: Game },
    { path: "ranking", component: Ranking },
    { path: "**", redirectTo: "" }
];
