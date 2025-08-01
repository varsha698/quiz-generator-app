
import { Injectable, inject, httpResource, Resource } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({ providedIn: 'root' })
export class OpenAiService {
  private http = inject(HttpClient);

  getQuiz(prompt: string): Resource<unknown> {
    return httpResource(this.http.post('/api/generate-quiz', { prompt }));
  }
}
