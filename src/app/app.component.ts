import { Component } from '@angular/core';
import { RegistroMascotaComponent } from './registro-mascota/registro-mascota.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegistroMascotaComponent],
  template: `<app-registro-mascota></app-registro-mascota>`
})
export class AppComponent {}
