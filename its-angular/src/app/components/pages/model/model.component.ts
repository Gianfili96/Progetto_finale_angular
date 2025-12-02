import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../navbar/navbar.component';
import { FooterComponent } from '../../footer/footer.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Cut {
  id: number;
  name: string;
  style: string;
  image: string;
}

@Component({
  selector: 'app-model',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, FormsModule],
  templateUrl: './model.component.html',
  styleUrl: './model.component.scss',
})
export class ModelComponent implements OnInit {
  cuts: Cut[] = [];
  filterText: string = '';

  ngOnInit(): void {
    this.cuts = [
      { id: 1, name: 'Taglio Classico', style: 'Classico', image: '1 (3).png' },
      { id: 2, name: 'Fade Moderno', style: 'Moderno', image: '2.png' },
      { id: 3, name: 'Buzz Cut', style: 'Minimal', image: '1 (3).png' },
      { id: 4, name: 'Crew Cut', style: 'Sportivo', image: '2.png' },
      { id: 5, name: 'Undercut', style: 'Moderno', image: '2.png' },
      { id: 6, name: 'Man Bun', style: 'Hipster', image: '3.png' },
      { id: 7, name: 'Mohawk', style: 'Alternativo', image: '1 (3).png' },
      { id: 8, name: 'Shaggy Hair', style: 'Casual', image: '2.png' },
    ];
  }

  get filteredCuts(): Cut[] {
    // Se non c’è testo nel filtro → mostra tutti i tagli
    if (!this.filterText) {
      return this.cuts;
    }
    return this.cuts.filter(
      (cut) =>
        cut.name.toLowerCase().includes(this.filterText.toLowerCase()) ||
        cut.style.toLowerCase().includes(this.filterText.toLowerCase())
    );
  }
}
