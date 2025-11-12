import { Cuenta } from './cuenta.model';

export interface Movimiento {
  id_Movimiento: number;
  fecha: string;
  tipo_Movimiento: string;
  valor: number;
  saldo: number;
  id_Cuenta: number;
  cuenta?: Cuenta;
}
