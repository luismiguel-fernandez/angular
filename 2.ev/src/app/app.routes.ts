import { Routes } from '@angular/router';
import { CarSection } from './car-section/car-section';
import { ManufacturerSection } from './manufacturer-section/manufacturer-section';
import { GarageSection } from './garage-section/garage-section';

export const routes: Routes = [
    { path: "vehicles", component: CarSection },
    { path: "manufacturers", component: ManufacturerSection },
    { path: "garage", component: GarageSection },
    { path: "**", redirectTo: "vehicles", pathMatch: "full" }
];
