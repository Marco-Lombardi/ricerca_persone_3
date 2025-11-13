import { Component, OnInit, inject, input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Form, Persona } from '../form/form';
import { Logica } from '../../backend/logica';





export interface Dati_persone {
  persona: Persona;
  luogo_nascita: string;
  stato_nascita: string;
  residenza: string,
  professione: string,
  numero_telefono: number;
  referente: string,
  titolo_studio: string,
}


@Component({
  selector: 'app-tabella',
  templateUrl: './tabella.html',
  styleUrl: './tabella.css',
  imports: [MatTableModule] // Incorporare Form Qui Dentro
 
})

export class Tabella implements OnInit {

  logica = inject(Logica)

  form = new(Form)
  
  datitabelle = this.logica.getDatiTabelle()
  
  dataSource = this.form.get_risultati_filtrati()

  filtro = input<Dati_persone[]>(this.form.get_risultati_filtrati());

  // dataSource = this.filtro()

  displayedColumns: string[] = ['luogo_nascita', 'stato_nascita', 'residenza', 'professione', 'numero_telefono', 'referente', 'titolo_studio'];

  ngOnInit(): void  {
  
  }

}

// Creare Proprietà di input che prende come valore i dati filtrati emessi dalla form
// Assegnare questi dati alla variabile data souce


