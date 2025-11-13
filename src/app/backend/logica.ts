import { Injectable } from '@angular/core';
import { Form } from '../features/form/form';

export interface Persona {
  nome: String;
  cognome: String;
  data_nascita: String;
  codice_fiscale: String;

}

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

@Injectable({
  providedIn: 'root'
})
export class Logica {

ELEMENT_PERSONA: Persona[] = [
  { nome: 'Marco', cognome: 'Rossi', data_nascita: '1992-12-13', codice_fiscale: 'DKKDS36KGSB07GVA' },
  { nome: 'Luca', cognome: 'Bianchi', data_nascita: '1985-05-01', codice_fiscale: 'LCBNCH85E01H501U' },
  { nome: 'Giulia', cognome: 'Verdi', data_nascita: '1990-07-22', codice_fiscale: 'GLVRDI90L62H501A' },
  { nome: 'Francesca', cognome: 'Neri', data_nascita: '1988-03-14', codice_fiscale: 'FRNRSN88C54H501T' },
  { nome: 'Alessandro', cognome: 'Moretti', data_nascita: '1979-11-30', codice_fiscale: 'LSNMRT79S30H501D' },
  { nome: 'Elena', cognome: 'Conti', data_nascita: '1992-09-08', codice_fiscale: 'LNCNTL92P48H501Y' },
  { nome: 'Davide', cognome: 'Galli', data_nascita: '1983-01-17', codice_fiscale: 'DVDGLL83A17H501Q' },
  { nome: 'Sara', cognome: 'Ricci', data_nascita: '1995-04-25', codice_fiscale: 'SRRCCI95D65H501J' },
  { nome: 'Matteo', cognome: 'Romano', data_nascita: '1987-10-09', codice_fiscale: 'MTTRMN87R09H501L' },
  { nome: 'Chiara', cognome: 'Greco', data_nascita: '1991-02-11', codice_fiscale: 'CHRGRC91B51H501S' },
  { nome: 'Marco', cognome: 'Esposito', data_nascita: '1993-11-10', codice_fiscale: 'CHUGRC91B51H501S' },
  { nome: 'Marco', cognome: 'Rossi', data_nascita: '1995-12-13', codice_fiscale: 'DKKDS36KGSB07GVA' },
  { nome: 'Luca', cognome: 'Bianchi', data_nascita: '1987-05-01', codice_fiscale: 'LCBNCH85E01H501U' }, 
  { nome: 'Giulia', cognome: 'Verdi', data_nascita: '1990-05-22', codice_fiscale: 'GLVRDI90L62H501A' }, 
  { nome: 'Francesca', cognome: 'Neri', data_nascita: '1990-03-14', codice_fiscale: 'FRNRSN88C54H501T' }, 
  { nome: 'Alessandro', cognome: 'Moretti', data_nascita: '1980-11-30', codice_fiscale: 'LSNMRT79S30H501D' }, 
  { nome: 'Elena', cognome: 'Conti', data_nascita: '1993-09-08', codice_fiscale: 'LNCNTL92P48H501Y' }, 
];




ELEMENT_DATI_PERSONE: Dati_persone[] = [
  { persona: this.ELEMENT_PERSONA[0], luogo_nascita: 'Roma', stato_nascita: 'ITA', residenza: 'Roma', professione: 'Ingegnere', numero_telefono: 1234567890, referente: 'Mario Rossi', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[1], luogo_nascita: 'Londra', stato_nascita: 'GB', residenza: 'Milano', professione: 'Medico', numero_telefono: 2345678901, referente: 'Luca Bianchi', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[2], luogo_nascita: 'Berlino', stato_nascita: 'GE', residenza: 'Napoli', professione: 'Avvocato', numero_telefono: 3456789012, referente: 'Giulia Verdi', titolo_studio: 'Master' },
  { persona: this.ELEMENT_PERSONA[3], luogo_nascita: 'Parigi', stato_nascita: 'FR', residenza: 'Torino', professione: 'Architetto', numero_telefono: 4567890123, referente: 'Franco Neri', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[4], luogo_nascita: 'Napoli', stato_nascita: 'ITA', residenza: 'Bologna', professione: 'Designer', numero_telefono: 5678901234, referente: 'Elisa Gallo', titolo_studio: 'Diploma' },
  { persona: this.ELEMENT_PERSONA[5], luogo_nascita: 'Milano', stato_nascita: 'ITA', residenza: 'Firenze', professione: 'Programmatore', numero_telefono: 6789012345, referente: 'Marco De Luca', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[6], luogo_nascita: 'Torino', stato_nascita: 'ITA', residenza: 'Genova', professione: 'Insegnante', numero_telefono: 7890123456, referente: 'Sara Bianchi', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[7], luogo_nascita: 'Palermo', stato_nascita: 'ITA', residenza: 'Palermo', professione: 'Infermiere', numero_telefono: 8901234567, referente: 'Antonio Russo', titolo_studio: 'Diploma' },
  { persona: this.ELEMENT_PERSONA[8], luogo_nascita: 'Bologna', stato_nascita: 'ITA', residenza: 'Catania', professione: 'Contabile', numero_telefono: 9012345678, referente: 'Chiara Ferri', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[9], luogo_nascita: 'Genova', stato_nascita: 'ITA', residenza: 'Verona', professione: 'Impiegato', numero_telefono: 3123456789, referente: 'Lorenzo Martini', titolo_studio: 'Diploma' },
  { persona: this.ELEMENT_PERSONA[10], luogo_nascita: 'Genova', stato_nascita: 'ITA', residenza: 'Verona', professione: 'Impiegato', numero_telefono: 3123456789, referente: 'Lorenzo Martini', titolo_studio: 'Diploma' },
  { persona: this.ELEMENT_PERSONA[11], luogo_nascita: 'Cagliari', stato_nascita: 'ITA', residenza: 'Bari', professione: 'Chef', numero_telefono: 1122334455, referente: 'Luca Sarra', titolo_studio: 'Diploma' },
  { persona: this.ELEMENT_PERSONA[12], luogo_nascita: 'Lisbon', stato_nascita: 'PT', residenza: 'Milano', professione: 'Designer', numero_telefono: 2233445566, referente: 'Marco Silva', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[13], luogo_nascita: 'Bari', stato_nascita: 'ITA', residenza: 'Napoli', professione: 'Marketing Specialist', numero_telefono: 3344556677, referente: 'Stefano Zani', titolo_studio: 'Master' },
  { persona: this.ELEMENT_PERSONA[14], luogo_nascita: 'Verona', stato_nascita: 'ITA', residenza: 'Verona', professione: 'Scrittore', numero_telefono: 4455667788, referente: 'Alessandro Casali', titolo_studio: 'Laurea' },
  { persona: this.ELEMENT_PERSONA[15], luogo_nascita: 'Roma', stato_nascita: 'ITA', residenza: 'Firenze', professione: 'Fotografo', numero_telefono: 5566778899, referente: 'Giulia De Rossi', titolo_studio: 'Diploma' },
  { persona: this.ELEMENT_PERSONA[16], luogo_nascita: 'Bologna', stato_nascita: 'ITA', residenza: 'Catania', professione: 'Contabile', numero_telefono: 9012345678, referente: 'Chiara Ferri', titolo_studio: 'Laurea' },
];



getDatiTabelle() {
  return this.ELEMENT_DATI_PERSONE;
}

filtradati(dati_form: any, element_dati_persone: Dati_persone[]): Dati_persone[] {
    let array_output: Dati_persone[] = element_dati_persone.filter((element_dati_persone) => { 
      return element_dati_persone.persona.nome === dati_form.nome && element_dati_persone.persona.cognome === dati_form.cognome
      && element_dati_persone.persona.data_nascita === dati_form.data_nascita && element_dati_persone.persona.codice_fiscale === dati_form.codice_fiscale
    });
    return array_output               
}

filtranome(nome: any) {
  if (nome !== undefined){
    return nome
  } else {
    return undefined
  }  
  
}

filtracognome(cognome: any) {
  if(cognome !== undefined){
    return cognome
  } else {
    return undefined
  }  
}

filtra_data_nascita(data_nascita: any){
  if(data_nascita !== undefined){
    return data_nascita
  } else {
    return undefined
  }
}

filtra_codice_fiscale(codice_fiscale: any){
  if(codice_fiscale !== undefined){
    return codice_fiscale
  } else {
    return undefined
  }
}


filtro_completo(
  element_dati_persone: Dati_persone[], 
  filtranome?: string, 
  filtracognome?: string, 
  filtra_data_nascita?: string, 
  filtra_codice_fiscale?: string
): Dati_persone[] {
  return element_dati_persone.filter((element_dati_persone) => {
    
    const nome = filtranome ? element_dati_persone.persona.nome.includes(filtranome) : true;
    const cognome = filtracognome ? element_dati_persone.persona.cognome.includes(filtracognome) : true;
    const data_nascita = filtra_data_nascita ? element_dati_persone.persona.data_nascita.includes(filtra_data_nascita) : true;
    const codice_fiscale = filtra_codice_fiscale ? element_dati_persone.persona.codice_fiscale.includes(filtra_codice_fiscale) : true;

    return nome && cognome && data_nascita && codice_fiscale;
  });
}

get_risultato_finale(){
  return this.filtro_completo
}
  
}
