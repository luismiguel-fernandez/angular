import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class PokeapiService {

    private urlBase:string = "https://pokeapi.co/api/v2/"

    private http = inject(HttpClient)

    getSamplePokemon() {
        this.http.get(this.urlBase + "pokemon")
    }
}
