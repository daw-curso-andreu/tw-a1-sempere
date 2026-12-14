import { Component, effect, signal } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { ListaEnlaces } from './components/lista-enlaces/lista-enlaces';
import { Destacado, Proyecto } from './components/destacado/destacado';

@Component({
  selector: 'app-root',
  imports: [Perfil, ListaEnlaces, Destacado],
  templateUrl: './app.html',
})
export class App {
  // Tema: true = oscuro. Se lee de localStorage al arrancar
  oscuro = signal(localStorage.getItem('tema') === 'oscuro');

  // Último proyecto de ejemplo (fácil de cambiar)
  proyecto: Proyecto = {
    titulo: 'Aurora Fest',
    descripcion: 'Web promocional de un festival de música con cuenta atrás, cartel, programación y entradas.',
    etiquetas: ['Vue', 'Tailwind', 'Vite'],
    url: 'https://github.com/daw-curso-andreu/tw-v1-sempere',
    emoji: '🎶',
  };

  constructor() {
    // Cada vez que cambia el signal, se añade o quita la clase "dark" de <html>
    // y se guarda la preferencia en localStorage
    effect(() => {
      const oscuro = this.oscuro();
      document.documentElement.classList.toggle('dark', oscuro);
      localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro');
    });
  }

  cambiarTema() {
    this.oscuro.update((valor) => !valor);
  }
}
