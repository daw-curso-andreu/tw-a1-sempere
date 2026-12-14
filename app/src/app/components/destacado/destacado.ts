import { Component, input } from '@angular/core';

export interface Proyecto {
  titulo: string;
  descripcion: string;
  etiquetas: string[];
  url: string;
  emoji: string;
}

@Component({
  selector: 'app-destacado',
  imports: [],
  templateUrl: './destacado.html',
})
export class Destacado {
  // Dato que recibe del padre (App)
  proyecto = input.required<Proyecto>();
}
