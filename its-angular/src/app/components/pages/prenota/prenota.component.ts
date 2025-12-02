import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FooterComponent } from '../../footer/footer.component';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-prenota',
  standalone: true,
  imports: [CommonModule, FormsModule, FooterComponent, NavbarComponent],
  templateUrl: './prenota.component.html',
  styleUrl: './prenota.component.scss',
})
export class PrenotaComponent {
  // Modello del form
  appointment = {
    nome: '',
    cognome: '',
    telefono: '',
    email: '',
    data: '',
    ora: '',
    servizio: '',
    barbiere: '',
    note: '',
  };

  // Opzioni per i select
  servizi = [
    { id: 'taglio', nome: 'Taglio Capelli', durata: '30 min', prezzo: '25€' },
    { id: 'barba', nome: 'Barba', durata: '20 min', prezzo: '15€' },
    { id: 'taglio-barba', nome: 'Taglio + Barba', durata: '45 min', prezzo: '35€' },
    { id: 'rasatura', nome: 'Rasatura Completa', durata: '30 min', prezzo: '20€' },
    { id: 'colore', nome: 'Colore Capelli', durata: '60 min', prezzo: '40€' },
  ];

  barbieri = [
    { id: 'mario', nome: 'Mario Rossi' },
    { id: 'luca', nome: 'Luca Bianchi' },
    { id: 'giuseppe', nome: 'Giuseppe Verdi' },
    { id: 'qualsiasi', nome: 'Nessuna preferenza' },
  ];

  // Orari disponibili
  orari = [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
  ];

  // Stato del form
  submitted = false;

  // Data minima (oggi)
  get minDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  onSubmit() {
    if (this.isFormValid()) {
      this.submitted = true;
      console.log('Prenotazione inviata:', this.appointment);

      // Simulazione invio
      setTimeout(() => {
        alert('Prenotazione confermata! Riceverai una email di conferma.');
        this.resetForm();
      }, 1000);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.appointment.nome &&
      this.appointment.cognome &&
      this.appointment.telefono &&
      this.appointment.email &&
      this.appointment.data &&
      this.appointment.ora &&
      this.appointment.servizio &&
      this.appointment.barbiere
    );
  }

  resetForm() {
    this.appointment = {
      nome: '',
      cognome: '',
      telefono: '',
      email: '',
      data: '',
      ora: '',
      servizio: '',
      barbiere: '',
      note: '',
    };
    this.submitted = false;
  }

  getServizioInfo(servizioId: string) {
    return this.servizi.find((s) => s.id === servizioId);
  }
}
