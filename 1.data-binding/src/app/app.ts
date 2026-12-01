import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';

@Component({
  imports: [RouterOutlet, Header, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('1.data-binding');

  public currentYear:string = "2026-27"
  private favSubject:string = "Sostenibilidad"

  getFavSubject() {
    return this.favSubject
  }

  revealTeacher() {
    this.favSubject = "Sostenibilidad, impartida por el más mejor"
  }

  setCurrentYear(newCurrentYear:string) {
    this.currentYear = newCurrentYear
  }
}
