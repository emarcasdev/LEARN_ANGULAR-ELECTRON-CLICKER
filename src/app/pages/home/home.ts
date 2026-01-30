import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule, NgModel } from '@angular/forms';
import { Modal } from '../../components/modal/modal';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, FormsModule, Modal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  showModal: boolean = false; // Indicador si se muestra el modal
  name: string = ''; // Nombre del jugador
  submitted: boolean = false; // Indicador si a intentado empezar a jugar

  constructor(public router: Router) {}

  // Funcion para iniciar el juego
  startGame(name: NgModel): void {
    this.submitted = true;

    // Si el nombre es invalido, no dejar jugar
    if (name.invalid) return;

    this.showModal = false;
    this.router.navigate(['/game'], {
      state: { name: this.name }
    });

    // Resetear nombre y indicador de intento de jugar
    this.name = '';
    this.submitted = false;
  }

  // Funcion para mostrar el modal
  show(): void {
    this.showModal = true;
  }

  // Funcion para cerrar el modal
  cancel(): void {
    this.showModal = false;
    this.name = '';
    this.submitted = false;
  }
}