import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GameService } from '../../core/services/game.service';
import { Score } from '../../interfaces/game.interface';

@Component({
  selector: 'app-ranking',
  imports: [RouterModule],
  templateUrl: './ranking.html',
  styleUrl: './ranking.css',
})
export class Ranking implements OnInit {
  scores: Score[] = []; // Lista de mejores puntuaciones

  constructor(
    public cdr: ChangeDetectorRef,
    public gameService: GameService
  ) {}

  // Funcion para obtener el ranking de puntuaciones
  ngOnInit(): void {
    this.gameService.getRanking().then((data: Score[]) => {
      this.scores = data;
      this.cdr.detectChanges();
    });
  }
}