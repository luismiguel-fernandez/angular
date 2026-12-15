import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Favs } from '../favs';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-car-card',
  styleUrl: './car-card.css',
  templateUrl: './car-card.html',
})
export class CarCard {
  @Input() oneCar:any

  constructor(private favs:Favs) {

  }

  addCarToFavs() {
    this.favs.addCarToFavs(this.oneCar.id)
  }

  isAlreadyInFavs() {
    return this.favs.isAlreadyInFavs(this.oneCar.id)
  }

  removeCarFromFavs() {
    this.favs.removeCarFromFavs(this.oneCar.id)
  }
}
