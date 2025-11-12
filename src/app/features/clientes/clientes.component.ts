import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent {
  filtro = '';

  clientes = [
    {
      id_Cliente: 1,
      estado: 'A',
      persona: { nombre: 'Domenica Falconi', direccion: 'Jipijapa', telefono: '0998877998' }
    },
    {
      id_Cliente: 2,
      estado: 'A',
      persona: { nombre: 'Jefferson Cango', direccion: 'El Condado', telefono: '0984416919' }
    }
  ];

  get clientesFiltrados() {
    return this.clientes.filter(c =>
      c.persona.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  filtrarClientes() {} // placeholder, solo para evitar error

  editar(cliente: any) {
    alert(`Editar cliente: ${cliente.persona.nombre}`);
  }

  eliminar(id: number) {
    alert(`Eliminar cliente con id: ${id}`);
  }
}
