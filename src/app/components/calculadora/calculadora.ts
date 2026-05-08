import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {

resultado = 7;


n1 = 0;
n2 = 0;


Sumar(){
this.resultado=this.n1+ this.n2;
}
Restar(){
this.resultado=this.n1- this.n2;
}
Multiplicacion(){
this.resultado=this.n1*this.n2;
}
Division() {
  if (this.n2 === 0) {
    alert("No se puede dividir entre cero");
    this.resultado = 0;
  } else {
    this.resultado = this.n1 / this.n2;
  }
}


}
