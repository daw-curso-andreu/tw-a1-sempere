import { Component, signal } from '@angular/core';
import { BotonEnlace, Enlace } from '../boton-enlace/boton-enlace';

@Component({
  selector: 'app-lista-enlaces',
  imports: [BotonEnlace],
  templateUrl: './lista-enlaces.html',
})
export class ListaEnlaces {
  // Enlaces de ejemplo (fáciles de cambiar)
  enlaces: Enlace[] = [
    { titulo: 'Mi portfolio', descripcion: 'Proyectos y trabajos', url: 'https://andreusempere.github.io/Portfolio/', emoji: '💼' },
    { titulo: 'GitHub', descripcion: 'Código de mis ejercicios', url: 'https://github.com/AndreuSempere', emoji: '💻' },
    { titulo: 'LinkedIn', descripcion: 'Conectemos', url: 'https://www.linkedin.com/in/andreu-sempere-mico-0bb3411a4', emoji: '🤝' },
    { titulo: 'Blog', descripcion: 'Apuntes de clase y trucos', url: 'https://github.com/daw-curso-andreu', emoji: '📝' },
    { titulo: 'Escríbeme', descripcion: 'Para colaborar o preguntar', url: 'mailto:andreusm1707@gmail.com', emoji: '✉️' },
  ];

  // Clics de cada enlace, por título
  clics = signal<Record<string, number>>({});

  contar(titulo: string) {
    this.clics.update((c) => ({ ...c, [titulo]: (c[titulo] ?? 0) + 1 }));
  }
}
