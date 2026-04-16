import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface SWCharacter {
  name:      string;
  height:    string;
  homeworld: string;
  films:     string[];
}

export interface SWVehicle {
  name:             string;
  model:            string;
  manufacturer:     string;
  cost_in_credits:  string;
  passengers:       string;
}

export interface SWStarship {
  name:            string;
  model:           string;
  manufacturer:    string;
  cost_in_credits: string;
  crew:            string;
}

@Injectable({ providedIn: 'root' })
export class StarWarsService {
  private http = inject(HttpClient);
  private base = 'https://swapi.info/api';

  getCharacter(id: number): Observable<SWCharacter> {
    return this.http.get<SWCharacter>(`${this.base}/people/${id}`);
  }

  // susing the api to get the list of vehicles and starships
  getVehicles(): Observable<SWVehicle[]> {
    return this.http.get<SWVehicle[]>(`${this.base}/vehicles/`);
  }

  getStarships(): Observable<SWStarship[]> {
    return this.http.get<SWStarship[]>(`${this.base}/starships/`);
  }
}