import { Component, ChangeDetectionStrategy } from '@angular/core';
import { QuizGenerator } from '../app/quiz-generator';
import { QuizList } from './quiz-list';

@Component({
  selector: 'quiz-app',
  template: `
    <h1>AI Quiz Generator</h1>
    <quiz-generator />
    <quiz-list />
  `,
  imports: [QuizGenerator, QuizList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'quiz-app' }
})
export default class QuizApp {}
