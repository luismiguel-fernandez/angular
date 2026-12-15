import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-manufacturer-card',
  styleUrl: './manufacturer-card.css',
  templateUrl: './manufacturer-card.html',
})
export class ManufacturerCard {
  @Input() oneManufacturer:any
}
