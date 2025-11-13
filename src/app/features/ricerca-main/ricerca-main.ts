import { Component, inject, input, signal } from '@angular/core';
import { Form } from "../form/form";
import { Tabella } from "../tabella/tabella";
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-ricerca-main',
  imports: [Form, Tabella, MatButtonModule, RouterLink],
  templateUrl: './ricerca-main.html',
  styleUrl: './ricerca-main.css',
})


export class RicercaMain {

  ricevo_evento = signal([])

  ricevi_evento(testo: any){
    this.ricevo_evento.set(testo)
    console.log((testo), "prova")
    return testo
  }

}


