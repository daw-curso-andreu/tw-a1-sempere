import { Component } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { ListaEnlaces } from './components/lista-enlaces/lista-enlaces';
import { Destacado, Proyecto } from './components/destacado/destacado';

@Component({
  selector: 'app-root',
  imports: [Perfil, ListaEnlaces, Destacado],
  templateUrl: './app.html',
})
export class App {
  // Último proyecto de ejemplo (fácil de cambiar)
  proyecto: Proyecto = {
    titulo: 'Aurora Fest',
    descripcion: 'Web promocional de un festival de música con cuenta atrás, cartel, programación y entradas.',
    etiquetas: ['Vue', 'Tailwind', 'Vite'],
    url: 'https://example.com/aurora-fest',
    emoji: '🎶',
  };
}
