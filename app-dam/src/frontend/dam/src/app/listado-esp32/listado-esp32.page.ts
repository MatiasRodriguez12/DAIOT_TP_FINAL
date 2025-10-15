import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, IonItem, IonLabel, IonCard, IonCardContent } from '@ionic/angular/standalone';
import { DispositivoService } from '../services/dispositivo.service';
import { LecturaESP32 } from '../models/datosesp32.interface';
import { PersonalizarFechaPipe } from '../pipe/personalizar-fecha.pipe';

@Component({
  selector: 'app-listado-esp32',
  templateUrl: './listado-esp32.page.html',
  styleUrls: ['./listado-esp32.page.scss'],
  standalone: true,
  imports: [PersonalizarFechaPipe,IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonList, IonItem, IonLabel, IonCard, IonCardContent]
})
export class ListadoEsp32Page implements OnInit, OnDestroy {

  mediciones: LecturaESP32[] = [];
  private intervalId?: any; // Para almacenar el ID del setInterval

  constructor(public dispositivoService: DispositivoService) {}

  async ngOnInit() {
    await this.cargarDatos(); // Carga inicial
    // Cada 10 segundos recarga los datos
    this.intervalId = setInterval(() => {
      this.cargarDatos();
    }, 10000); 
  }

  ngOnDestroy() {
    // Limpiamos el intervalo al salir de la página para evitar fugas de memoria
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private async cargarDatos() {
    try {
      this.mediciones = await this.dispositivoService.getDatos();
      console.log('Datos recargados:', this.mediciones);
    } catch (error) {
      console.error('Error al obtener las mediciones:', error);
    }
  }
}