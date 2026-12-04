import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface Mascota {
  nombreMascota: string;
  tipoMascota: string;
  edad: number;
  nombrePropietario: string;
}

@Component({
  selector: 'app-registro-mascota',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro-mascota.component.html',
  styleUrls: ['./registro-mascota.component.css']
})
export class RegistroMascotaComponent {
  mascotaForm: FormGroup;
  tiposMascota: string[] = ['Perro', 'Gato', 'Ave', 'Roedor', 'Reptil', 'Otro'];
  mascotasRegistradas: Mascota[] = [];

  constructor(private fb: FormBuilder) {
    this.mascotaForm = this.fb.group({
      nombreMascota: ['', [Validators.required]],
      tipoMascota: ['', [Validators.required]],
      edad: [null, [Validators.required, Validators.min(1)]],
      nombrePropietario: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  campoEsInvalido(campo: string): boolean {
    const control = this.mascotaForm.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  registrarMascota(): void {
    if (this.mascotaForm.valid) {
      const mascotaAgregada: Mascota = this.mascotaForm.value;
      this.mascotasRegistradas.push(mascotaAgregada);

      const numero = this.mascotasRegistradas.length;
      console.log(`=== Mascota agregada #${numero} ===`);
      console.log('Nombre de la mascota:', mascotaAgregada.nombreMascota);
      console.log('Tipo de mascota:', mascotaAgregada.tipoMascota);
      console.log('Edad:', mascotaAgregada.edad);
      console.log('Nombre del propietario:', mascotaAgregada.nombrePropietario);
      console.table(mascotaAgregada);

      this.mostrarCadaMascotaEnConsola();
      this.mascotaForm.reset({ tipoMascota: '' });
    } else {
      this.mascotaForm.markAllAsTouched();
    }
  }

  mostrarCadaMascotaEnConsola(): void {
    console.log(`--- Listado completo (${this.mascotasRegistradas.length} registradas) ---`);
    this.mascotasRegistradas.forEach((mascota, index) => {
      console.log(
        `[${index + 1}] Mascota: ${mascota.nombreMascota} | Tipo: ${mascota.tipoMascota} | Edad: ${mascota.edad} | Propietario: ${mascota.nombrePropietario}`
      );
    });
  }
}
