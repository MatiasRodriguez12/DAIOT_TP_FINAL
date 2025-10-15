import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LecturaESP32 } from '../models/datosesp32.interface';
@Injectable({
  providedIn: 'root'
})
export class DispositivoService {

  constructor(private _http: HttpClient) { }

  getDatos(): Promise<LecturaESP32[]> {
    return firstValueFrom(
      this._http.get<LecturaESP32[]>(
      "http://localhost:8000/datos"
      )
    );
  }
  
}
