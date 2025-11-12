import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movimientos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movimientos.component.html',
  styleUrls: ['./movimientos.component.css']
})
export class MovimientosComponent {
  filtro = '';
  movimientos = [
    { id_Cuenta: 1, fecha: '2025-11-12', tipo_movimiento: 'Depósito', valor: 200, saldo: 1200 },
    { id_Cuenta: 1, fecha: '2025-11-11', tipo_movimiento: 'Retiro', valor: 50, saldo: 950 }
  ];

  get filtrados() {
    return this.movimientos.filter(m =>
      m.tipo_movimiento.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  filtrar() {}
  generarPDF() {
    alert('Se generará un PDF con los movimientos');
  }
}
