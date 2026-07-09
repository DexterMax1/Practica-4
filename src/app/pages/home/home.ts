import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink], // 👈 Esto activa el botón de "Ver Catálogo"
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}