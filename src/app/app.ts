import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  dnaInput = '';
  result: boolean | null = null;
  error = '';

  isMutant(dna: string[]): boolean {
    const size = dna.length;
    if (!size || dna.some(row => row.length !== size)) {
      throw new Error('La matriz de ADN debe ser NxN');
    }
    let matches = 0;
    const directions = [
      [0, 1], // horizontal
      [1, 0], // vertical
      [1, 1], // diagonal principal
      [1, -1] // diagonal inversa
    ];
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const current = dna[row][col];
        if (!['A', 'T', 'C', 'G'].includes(current)) {
          throw new Error('El ADN contiene caracteres inválidos');
        }
        for (const [dx, dy] of directions) {
          if (
            this.hasSequence(dna, row, col, dx, dy, current)
          ) {
            matches++;
            if (matches > 1) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }
  hasSequence(
    dna: string[],
    row: number,
    col: number,
    dx: number,
    dy: number,
    value: string
  ): boolean {
    const size = dna.length;
    for (let i = 1; i < 4; i++) {
      const nextRow = row + dx * i;
      const nextCol = col + dy * i;
      if (
        nextRow < 0 ||
        nextRow >= size ||
        nextCol < 0 ||
        nextCol >= size ||
        dna[nextRow][nextCol] !== value
      ) {
        return false;
      }
    }
    return true;
  }
    validateDna(): void {
    3
    this.error = '';
    this.result = null;
    try {
      const dna = this.dnaInput
        .split('\n')
        .map(value => value.trim().toUpperCase())
        .filter(value => value);
      this.result = this.isMutant(dna);
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Error inesperado';
    }
  }
}
