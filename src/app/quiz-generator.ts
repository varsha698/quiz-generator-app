// src/app/quiz-generator.ts
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'quiz-generator',
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="prompt" placeholder="Enter quiz topic" />
      <button type="submit">Generate</button>
    </form>
    @if (error()) {
      <p>{{ error() }}</p>
    }
  `,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'quiz-generator' }
})
export class QuizGenerator {
  private fb = inject(FormBuilder);
  form = this.fb.group({ prompt: [''] });
  error = signal('');

  onSubmit() {
    const prompt = this.form.get('prompt')?.value?.trim();
    if (!prompt) {
      this.error.set('Enter a topic.');
      return;
    }
   
  }
}
