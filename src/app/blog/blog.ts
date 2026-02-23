import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Noticia {
  titulo: string;
  imagen: string;
  texto: string;
  fecha: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class BlogComponent {
  mensajeError = '';
  noticias: Noticia[] = [
    {
      titulo: 'Bienvenida al blog',
      imagen: 'https://picsum.photos/seed/blog1/800/400',
      texto: 'Este es el primer artículo de nuestro blog. Aquí compartiremos noticias, tutoriales y reflexiones sobre tecnología y desarrollo web.',
      fecha: '2025-02-20'
    },
    {
      titulo: 'Angular y las Single Page Applications',
      imagen: 'https://picsum.photos/seed/angular/800/400',
      texto: 'Angular permite crear aplicaciones web modernas de una sola página (SPA) con un ecosistema robusto de herramientas y mejores prácticas.',
      fecha: '2025-02-21'
    }
  ];

  nuevoTitulo = '';
  nuevaImagen = '';
  nuevoTexto = '';
  nuevaFecha = '';

  agregarNoticia(): void {
    this.mensajeError = '';

    const titulo = this.nuevoTitulo?.trim() ?? '';
    const imagen = this.nuevaImagen?.trim() ?? '';
    const texto = this.nuevoTexto?.trim() ?? '';
    const fecha = this.nuevaFecha?.trim() ?? '';

    if (!titulo) {
      this.mensajeError = 'El título es obligatorio.';
      return;
    }
    if (!imagen) {
      this.mensajeError = 'La URL de la imagen es obligatoria.';
      return;
    }
    if (!texto) {
      this.mensajeError = 'El texto o cuerpo de la noticia es obligatorio.';
      return;
    }
    if (!fecha) {
      this.mensajeError = 'La fecha de publicación es obligatoria.';
      return;
    }

    this.noticias.push({
      titulo,
      imagen,
      texto,
      fecha
    });

    this.nuevoTitulo = '';
    this.nuevaImagen = '';
    this.nuevoTexto = '';
    this.nuevaFecha = '';
  }
}
