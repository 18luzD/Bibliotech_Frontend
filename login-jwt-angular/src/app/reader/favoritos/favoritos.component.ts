import { Component, OnInit } from '@angular/core';
import { ReaderService } from '../reader.service';
import { Favorito } from '../favorito.model';
import { AuthService } from '../../auth/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.scss']
})
export class FavoritosComponent implements OnInit {
  
  favoritos: Favorito[] = [];
  loading = false;
  error = '';
  
  constructor(
    private readerService: ReaderService,
    public authService: AuthService
  ) {}
  
  ngOnInit(): void {
    this.cargarFavoritos();
  }
  
  cargarFavoritos(): void {
    this.loading = true;
    this.readerService.obtenerMisFavoritos().subscribe({
      next: (data) => {
        this.favoritos = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar favoritos';
        this.loading = false;
        console.error(err);
      }
    });
  }
  
  /**
   * Eliminar de favoritos con confirmación
   */
  eliminarDeFavoritos(favoritoId: number, titulo: string): void {
    Swal.fire({
      title: '¿Quitar de favoritos?',
      text: `"${titulo}" se eliminará de tu lista de favoritos`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, quitar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#e53935',
      cancelButtonColor: '#6c757d',
      background: 'rgba(0, 0, 0, 0.85)',
      color: '#ffffff',
      customClass: {
        popup: 'custom-swal-popup',
        title: 'custom-swal-title',
        confirmButton: 'custom-swal-confirm',
        cancelButton: 'custom-swal-cancel'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.readerService.eliminarFavorito(favoritoId).subscribe({
          next: () => {
            this.cargarFavoritos();
            Swal.fire({
              title: 'Eliminado',
              text: 'Libro eliminado de favoritos',
              icon: 'success',
              timer: 2000,
              showConfirmButton: false,
              background: 'rgba(0, 0, 0, 0.85)',
              color: '#ffffff'
            });
          },
          error: (err) => {
            Swal.fire({
              title: 'Error',
              text: 'No se pudo eliminar el favorito',
              icon: 'error',
              background: 'rgba(0, 0, 0, 0.85)',
              color: '#ffffff'
            });
          }
        });
      }
    });
  }
  
  /**
   * Leer libro desde favoritos
   */
  leerLibro(libroId: number): void {
    // Registrar lectura primero
    this.readerService.registrarLectura(libroId).subscribe({
      next: () => {
        window.open(`http://localhost:8087/api/libros/${libroId}/leer`, '_blank');
      },
      error: (err) => {
        console.error(err);
        window.open(`http://localhost:8087/api/libros/${libroId}/leer`, '_blank');
      }
    });
  }
}