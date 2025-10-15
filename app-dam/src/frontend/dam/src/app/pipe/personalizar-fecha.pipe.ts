import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'personalizarFecha',
  standalone: true
})
export class PersonalizarFechaPipe implements PipeTransform {

  transform(value: string | Date): string {
    if (!value) return 'Sin fecha';
    
    const fecha = new Date(value);
    if (isNaN(fecha.getTime())) return 'Fecha inválida';

    // Mostrar fecha y hora en formato local argentino
    return fecha.toLocaleString('es-AR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

}
