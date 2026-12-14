import { Component } from '@angular/core';
import { CarSection } from '../car-section/car-section';

@Component({
  imports: [CarSection],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
