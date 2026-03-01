import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReaderRoutingModule } from './reader-routing.module';
import { HistorialComponent } from './historial/historial.component';
import { FavoritosComponent } from './favoritos/favoritos.component';

@NgModule({
  declarations: [
    HistorialComponent,
    FavoritosComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReaderRoutingModule
  ]
})
export class ReaderModule { }