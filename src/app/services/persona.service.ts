import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PersonaService {

  api = 'http://localhost:3000/personas';

  constructor(private http: HttpClient) {}

  getPersonas() {
    return this.http.get<any[]>(this.api);
  }

  guardarPersona(data:any) {
    return this.http.post(this.api, data);
  }
}