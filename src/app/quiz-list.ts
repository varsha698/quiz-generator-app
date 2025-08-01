import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'quiz-list',
  template: `
    <section>
      <h2>Quiz</h2>
    </section>
  `,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'quiz-list' }
})
export class QuizList {}
