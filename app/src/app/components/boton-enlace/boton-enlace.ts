import { Component, input, output } from '@angular/core';

export interface Enlace {
  titulo: string;
  descripcion: string;
  url: string;
  emoji: string;
}

@Component({
  selector: 'app-boton-enlace',
  imports: [],
  templateUrl: './boton-enlace.html',
})
export class BotonEnlace {
  // Dato que recibe del padre (ListaEnlaces)
  enlace = input.required<Enlace>();
  clics = input(0);

  // Avisa al padre cuando se pulsa el botón
  pulsado = output<void>();
}
