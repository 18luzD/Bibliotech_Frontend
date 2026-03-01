export interface HistorialLectura {
  id?: number;
  libroId: number;
  tituloLibro: string;
  autorLibro: string;
  portadaUrl?: string;
  tipoLibro?: string;
  fechaAcceso: string;
}