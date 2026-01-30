import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { Modal } from '../../components/modal/modal';
import { GameService } from '../../core/services/game.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [RouterModule, Modal],
  templateUrl: './game.html',
  styleUrl: './game.css',
})
export class Game implements OnInit, OnDestroy {
  name: string = ''; // Nombre del jugador
  clics: number = 0; // Clics del jugador
  time: number = 10; // Tiempo 10 segundos
  interval!: number; // Intervalo
  finished: boolean = false; // Indicador si se ha terminado el juego

  constructor(
    public router: Router,
    public cdr: ChangeDetectorRef,
    public gameService: GameService
  ) {}

  // Funcion para iniciar el juego
  ngOnInit(): void {
    this.name = history.state.name;

    this.interval = setInterval(() => {
      this.time--;
      this.cdr.detectChanges();

      if (this.time === 0) this.finish();
    }, 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
  }

  // Funcion para incrementar la puntuación
  click(): void {
    // Si no termino la partida, sumar un clic
    if (!this.finished) this.clics++;
  }

  // Funcion para finalizar la partida
  async finish(): Promise<void> {
    this.finished = true;
    clearInterval(this.interval);

    this.cdr.detectChanges();

    // Guardar los clics
    await this.gameService.saveScore(this.name, this.clics);
  }

  // Funcion para volver al inicio
  goHome(): void {
    this.router.navigate(['/']);
  }
}