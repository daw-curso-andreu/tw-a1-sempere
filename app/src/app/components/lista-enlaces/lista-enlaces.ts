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
    { titulo: 'Mi portfolio', descripcion: 'Proyectos y trabajos', url: 'https://example.com/portfolio', emoji: '💼' },
    { titulo: 'GitHub', descripcion: 'Código de mis ejercicios', url: 'https://github.com', emoji: '💻' },
    { titulo: 'LinkedIn', descripcion: 'Conectemos', url: 'https://linkedin.com', emoji: '🤝' },
    { titulo: 'Blog', descripcion: 'Apuntes de clase y trucos', url: 'https://example.com/blog', emoji: '📝' },
    { titulo: 'Canal de YouTube', descripcion: 'Tutoriales cortos', url: 'https://youtube.com', emoji: '🎬' },
    { titulo: 'Escríbeme', descripcion: 'Para colaborar o preguntar', url: 'mailto:hola@example.com', emoji: '✉️' },
  ];

  // Clics de cada enlace, por título
  clics = signal<Record<string, number>>({});

  contar(titulo: string) {
    this.clics.update((c) => ({ ...c, [titulo]: (c[titulo] ?? 0) + 1 }));
  }
}
