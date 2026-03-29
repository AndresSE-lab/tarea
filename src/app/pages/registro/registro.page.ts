import { Component, OnInit } from '@angular/core';
import { PersonaService } from '../../services/persona.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class RegistroPage implements OnInit {

  persona = {
    nombre: '',
    apellido: '',
    edad: null,
    correo: '',
    telefono: '',
    ciudad: ''
  };

  personas: any[] = [];

  constructor(
    private personaService: PersonaService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.cargarPersonas();
  }

  cargarPersonas() {
    this.personaService.getPersonas().subscribe((data:any) => {
      this.personas = data;
    });
  }

  async guardar() {
    this.personaService.guardarPersona(this.persona).subscribe(async () => {
      await this.mostrarToast('Guardado correctamente');
      this.limpiar();
      this.cargarPersonas();
    });
  }

  limpiar() {
    this.persona = {
      nombre: '',
      apellido: '',
      edad: null,
      correo: '',
      telefono: '',
      ciudad: ''
    };
  }

  async mostrarToast(msg:string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      position: 'top'
    });
    toast.present();
  }
}