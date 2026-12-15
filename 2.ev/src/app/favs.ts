import { Service } from '@angular/core';

@Service()
export class Favs {
    private favCars:string[] = []

    getFavCars() {
        return this.favCars
    }

    addCarToFavs(id:string) {
        if (!this.favCars.includes(id))
            this.favCars.push(id)

        console.log(this.favCars)
    }

    removeCarFromFavs(id:string) {
        //FORMA 1 --> borrado clásico: busco el id en el array y me quedo con su posicion
        //borrar el elementos de esa posicion
        //  let position = this.favCars.indexOf(id)
        //  if (position >= 0) this.favCars.splice(position,1)
        //FORMA 2 --> eliminar = filtrar
        this.favCars =  this.favCars.filter( car => car != id)
        console.log(this.favCars)
    }

    isAlreadyInFavs(id:string) {
        return ( this.favCars.includes(id) )
    }
}
