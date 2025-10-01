import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent implements OnInit {
  // Variable para almacenar la URL segura del mapa de Google Maps.
  mapUrl!: SafeResourceUrl;

  // Objeto para almacenar los datos del formulario, incluyendo 'asunto'.
  contacto = {
    nombre: '',
    email: '',
    asunto: '', // Añadido el campo asunto
    mensaje: ''
  };

  // Bandera booleana para controlar la visibilidad del mensaje de éxito del formulario.
  formularioEnviado: boolean = false;

  constructor(private sanitizer: DomSanitizer) {
    // La inicialización del mapa se hará en ngOnInit.
  }

  ngOnInit(): void {
    // Solo la URL del iframe, no la etiqueta completa, para DomSanitizer.
    const urlOnly = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3103.866983063014!2d-67.99069922322579!3d-38.927017698480974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x960a30e87f553b57%3A0x199e589d55c59530!2sColombia%20875%2C%20R8324%20Cipolletti%2C%20R%C3%ADo%20Negro!5e0!3m2!1ses!2sar!4v1753874030012!5m2!1ses!2sar';
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(urlOnly);
  }

  /**
   * Método que se ejecuta cuando el formulario es enviado (a través del evento (ngSubmit)).
   * Contiene la lógica para procesar los datos del formulario.
   */
  enviarFormulario(): void {
    // Verifica si todos los campos obligatorios tienen un valor.
    if (this.contacto.nombre && this.contacto.email && this.contacto.mensaje) {
      // Si el formulario es válido, se imprimen los datos en la consola del navegador.
      console.log('Datos del formulario de contacto:', this.contacto);

      // Reinicia el objeto 'contacto' a sus valores iniciales (campos vacíos).
      this.contacto = {
        nombre: '',
        email: '',
        asunto: '', // Reinicia también el asunto
        mensaje: ''
      };

      // Establece la bandera 'formularioEnviado' a 'true' para mostrar el mensaje de éxito en el HTML.
      this.formularioEnviado = true;

      // Opcional: Programa el ocultamiento del mensaje de éxito después de 5 segundos.
      setTimeout(() => {
        this.formularioEnviado = false; // Oculta el mensaje de éxito.
      }, 5000); // 5000 milisegundos = 5 segundos.
    } else {
      // Si la validación falla (algún campo obligatorio está vacío), se muestra una advertencia en la consola.
      console.warn('El formulario no es válido. Revisa los campos obligatorios.');
      // Aquí podrías añadir lógica para mostrar un mensaje de error más amigable al usuario en el HTML.
    }
  }
}
