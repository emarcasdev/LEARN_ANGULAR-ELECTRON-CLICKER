import { Injectable } from "@angular/core";
import { Score } from "../../interfaces/game.interface";

@Injectable({ providedIn: 'root' })
export class GameService {
  // Guarda la puntuación en la db
  saveScore(name: string, clics: number): Promise<boolean> {
    const api = (globalThis as any).api; // Acceder a la api de electron
    return api.saveScore(name, clics) ?? Promise.resolve(false);
  }

  // Obtiene el ranking de la db
  getRanking(): Promise<Score[]> {
    const api = (globalThis as any).api; // Acceder a la api de electron
    return api.getRanking() ?? Promise.resolve([]);
  }
}