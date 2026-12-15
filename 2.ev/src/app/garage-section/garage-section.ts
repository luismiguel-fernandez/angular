import { Component } from '@angular/core';
import { Favs } from '../favs';
import { CarCard } from '../car-card/car-card';

@Component({
  imports: [CarCard],
  selector: 'app-garage-section',
  styleUrl: './garage-section.css',
  templateUrl: './garage-section.html',
})
export class GarageSection {
  constructor(private favs:Favs) {}

  getVehicleById(f:string) {
    return this.favs.getVehicleById(f)
  }



  
  getFavCars() {
    return this.favs.getFavCars()
  }
}
