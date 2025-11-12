import { Component } from '@angular/core';

@Component({
  selector: 'app-reportes',
  standalone: true,
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css']
})
export class ReportesComponent {
  titulo = 'Reportes de movimientos';

  descargarPDF() {
    alert('Aquí se generará el PDF de reportes.');
  }
}
