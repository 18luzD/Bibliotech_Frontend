import { Component, OnInit } from '@angular/core';
import { ReaderService } from '../reader.service';
import { HistorialLectura } from '../historial.model';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.scss']
})
export class HistorialComponent implements OnInit {
  
  historial: HistorialLectura[] = [];
  loading = false;
  error = '';
  
  constructor(
    private readerService: ReaderService,
    public authService: AuthService
  ) {}
  
  ngOnInit(): void {
    this.cargarHistorial();
  }
  
  cargarHistorial(): void {
    this.loading = true;
    this.readerService.obtenerMiHistorial().subscribe({
      next: (data) => {
        this.historial = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar el historial';
        this.loading = false;
        console.error(err);
      }
    });
  }
  
  /**
   * Volver a leer un libro del historial
   */
  volverLeer(libroId: number): void {
    window.open(`http://localhost:8087/api/libros/${libroId}/leer`, '_blank');
  }
  
  /**
   * Formatear fecha para mostrar
   */
  formatearFecha(fecha: string): string {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}