import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-crear-citas',
  templateUrl: './crear-citas.component.html',
  styleUrls: ['./crear-citas.component.css']
})
export class CrearCitasComponent implements OnInit {
  nombre= '';
  fecha= '';
  hora= '';
  sintomas= '';

  formularioIncorrecto= false;

  @Output() nuevaCita = new EventEmitter<any>();
  constructor() { }

  ngOnInit(): void {
  }

  agregarCita(){
    if(this.nombre== '' || this.fecha== '' || this.hora== '' || this.sintomas== ''){
      this.formularioIncorrecto= true;
      return;
    }
    this.formularioIncorrecto= false;

    //Creamos el objeto para enviarlo al padre
    const CITA = {
      nombre: this.nombre,
      fecha: this.fecha,
      hora: this.hora,
      sintomas: this.sintomas 
    }
    console.log(CITA);
    this.nuevaCita.emit(CITA);
    this.clearForm();
  }

  clearForm() {
    this.nombre = '';
    this.fecha = '';
    this.hora = '';
    this.sintomas = '';
  }
}
