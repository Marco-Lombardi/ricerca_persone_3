import { Component, EventEmitter, inject, input, model, output} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { RouterLink} from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormGroup} from '@angular/forms';
import { Dati_persone, Logica } from '../../backend/logica';
import { CdkObserveContent } from "@angular/cdk/observers";
import { from, of } from 'rxjs';
import { Observable } from 'rxjs';


export interface Persona {
  nome: String;
  cognome: String;
  data_nascita: String;
  codice_fiscale: String;

}

@Component({
  selector: 'app-form',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    CommonModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './form.html',
  styleUrl: './form.css',
})

export class Form {
  
  
  profileForm = new FormGroup({
    nome: new FormControl(''),
    cognome: new FormControl(''),
    data_nascita: new FormControl(''),
    codice_fiscale: new FormControl('')
  })

dati_persone: ({ 
  persona: Persona;
  luogo_nascita: string;
  stato_nascita: string;
  residenza: string,
  professione: string,
  numero_telefono: number;
  referente: string,
  titolo_studio: string,})[] = [];

logica = inject(Logica)

output_form_event = output<any>() // proprietà output

  onSubmit() {
    this.dati_persone = this.logica.getDatiTabelle()
    console.warn(this.profileForm.value);
    const datiform: any = this.profileForm.value // Creazione Array con Dati Form
    console.log('datiform', datiform); // Stampa i dati inseriti nella form
    // console.log(this.logica.filtradati(datiform, this.dati_persone), "servizio filtradati") 
    // const a = this.logica.filtranome(datiform.nome) // mette nella variabile a Nome Inserito nella Form
    // const b = this.logica.filtracognome(datiform.cognome) // mette nella variabile b Cognome Inserito nella Form
    // const c = this.logica.filtra_data_nascita(datiform.data_nascita) // mette nella variabile c Data Nascita Inserita Nella Form
    // const d = this.logica.filtra_codice_fiscale(datiform.codice_fiscale) // mette nella variabile d Codice Fiscale Inserito Nella Form
    // const e = this.logica.filtro_completo(this.dati_persone, a, b, c, d)
    // console.log(this.logica.filtro_completo(this.dati_persone, a, b, c, d), "servizio filtrocompleto")
    // const value = this.profileForm.value // OK.................
    // this.output_form_event.emit(value) // OK...................
    // console.log((value), "Proprietà Output") // Ok...................
    this.dati_persone = this.logica.getDatiTabelle()
    const valori_form: any = this.profileForm.value
    const nome = valori_form.nome
    const cognome = valori_form.cognome
    const data_nascita = valori_form.data_nascita
    const codice_fiscale = valori_form.codice_fiscale
    const dati_output = this.logica.filtro_completo(this.dati_persone, nome, cognome, data_nascita, codice_fiscale)
    const valori_output = dati_output
    this.output_form_event.emit(valori_output)
    return valori_form
        
  }

datiform: any = this.profileForm.value // Raccoglie nella variabile datiform i valori inseriti nella form

// Metodo Con Proprietà output
// evento(){
//   const valori: any = this.profileForm.value
//   this.output_form_event.emit(valori)
//   console.log((valori), "evento")
// }



// evento_dati_filtrati(){
//   this.dati_persone = this.logica.getDatiTabelle()
//   const valori_form: any = this.profileForm.value
//   const nome = valori_form.nome
//   const cognome = valori_form.cognome
//   const data_nascita = valori_form.data_nascita
//   const codice_fiscale = valori_form.codice_fiscale
//   const dati_output = this.logica.filtro_completo(this.dati_persone, nome, cognome, data_nascita, codice_fiscale)
//   const valori_output = dati_output
//   this.output_form_event.emit(valori_output)
//   return valori_form
  
// }

get_risultati_filtrati(){
  return this.onSubmit().value
}

}


// Dove salvare il progetto: vedere Stackblitz.com

