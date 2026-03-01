import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HistorialLectura } from './historial.model';
import { Favorito } from './favorito.model';

@Injectable({
  providedIn: 'root'
})
export class ReaderService {
  
  private readonly API = 'http://localhost:8087/api';
  
  constructor(private http: HttpClient) {}
  
  // =====================
  // HISTORIAL DE LECTURA
  // =====================
  
  /**
   * Registrar una lectura de libro
   * POST /api/historial
   */
  registrarLectura(libroId: number): Observable<HistorialLectura> {
    return this.http.post<HistorialLectura>(`${this.API}/historial`, { libroId });
  }
  
  /**
   * Obtener historial del usuario logueado
   * GET /api/historial/mio
   */
  obtenerMiHistorial(): Observable<HistorialLectura[]> {
    return this.http.get<HistorialLectura[]>(`${this.API}/historial/mio`);
  }
  
  // =====================
  // FAVORITOS
  // =====================
  
  /**
   * Agregar libro a favoritos
   * POST /api/favoritos
   */
  agregarFavorito(libroId: number): Observable<Favorito> {
    return this.http.post<Favorito>(`${this.API}/favoritos`, { libroId });
  }
  
  /**
   * Eliminar libro de favoritos
   * DELETE /api/favoritos/{id}
   */
  eliminarFavorito(favoritoId: number): Observable<string> {
    return this.http.delete(`${this.API}/favoritos/${favoritoId}`, { responseType: 'text' });
  }
  
  /**
   * Obtener favoritos del usuario logueado
   * GET /api/favoritos/mio
   */
  obtenerMisFavoritos(): Observable<Favorito[]> {
    return this.http.get<Favorito[]>(`${this.API}/favoritos/mio`);
  }
  
  /**
   * Leer libro (obtener URL del archivo)
   * GET /api/libros/{id}/leer
   */
  leerLibro(libroId: number): Observable<string> {
    return this.http.get(`${this.API}/libros/${libroId}/leer`, { responseType: 'text' });
  }
}