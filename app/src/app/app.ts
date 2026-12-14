import { Component } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { ListaEnlaces } from './components/lista-enlaces/lista-enlaces';
import { Destacado } from './components/destacado/destacado';

@Component({
  selector: 'app-root',
  imports: [Perfil, ListaEnlaces, Destacado],
  templateUrl: './app.html',
})
export class App {}
