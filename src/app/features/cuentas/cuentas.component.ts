import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cuentas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cuentas.component.html',
  styleUrls: ['./cuentas.component.css']
})
export class CuentasComponent {
  filtro = '';

  cuentas = [
    {
      id_Cuenta: 1,
      numero_Cuenta: '220220202022',
      tipo_Cuenta: 'Ahorros',
      saldo_Inicial: 1000,
      cliente: { persona: { nombre: 'Domenica Falconi' } }
    }
  ];

  get cuentasFiltradas() {
    return this.cuentas.filter(c =>
      c.numero_Cuenta.includes(this.filtro)
    );
  }

  filtrar() {} // placeholder
  editar(cuenta: any) {
    alert(`Editar cuenta: ${cuenta.numero_Cuenta}`);
  }
  eliminar(id: number) {
    alert(`Eliminar cuenta con id: ${id}`);
  }
}
