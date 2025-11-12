import { Cliente } from './cliente.model';
import { Movimiento } from './movimiento.model';

export interface Cuenta {
  id_Cuenta: number;
  numero_Cuenta: string;
  tipo_Cuenta: string;
  estado: string;
  saldo_Inicial: number;
  id_Cliente: number;
  cliente?: Cliente;
  movimientos?: Movimiento[];
}
