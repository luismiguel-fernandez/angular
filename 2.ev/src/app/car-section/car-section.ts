import { Component } from '@angular/core';
import { CarCard } from '../car-card/car-card';
import { Favs } from '../favs';

@Component({
  imports: [CarCard],
  selector: 'app-car-section',
  styleUrl: './car-section.css',
  templateUrl: './car-section.html',
})
export class CarSection {
  constructor(private favs:Favs) {

  }

  getVehicles() {
    return this.favs.getVehicles()
  }
}
