import { Persona } from './persona.model';
import { Cuenta } from './cuenta.model';

export interface Cliente {
  id_Cliente: number;
  contrasena: string;
  estado: string;
  id_Persona: number;
  persona?: Persona;
  cuentas?: Cuenta[];
}
