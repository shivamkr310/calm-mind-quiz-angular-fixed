import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Answer = { label: string; score: number };
type Question = { prompt: string; answers: Answer[] };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly questions: Question[] = [
    { prompt: 'How has your energy been today?', answers: [{ label: 'Low', score: 1 }, { label: 'A little up and down', score: 2 }, { label: 'Mostly steady', score: 3 }, { label: 'High and positive', score: 4 }] },
    { prompt: 'How easy was it to focus on one task?', answers: [{ label: 'Very difficult', score: 1 }, { label: 'A bit difficult', score: 2 }, { label: 'Fairly easy', score: 3 }, { label: 'Easy', score: 4 }] },
    { prompt: 'How connected did you feel to people around you?', answers: [{ label: 'Not much', score: 1 }, { label: 'A little', score: 2 }, { label: 'Quite connected', score: 3 }, { label: 'Very connected', score: 4 }] },
    { prompt: 'How well did you make time to rest?', answers: [{ label: 'I did not rest', score: 1 }, { label: 'Only briefly', score: 2 }, { label: 'I had some time', score: 3 }, { label: 'I made proper time', score: 4 }] },
    { prompt: 'How are you feeling about the day ahead?', answers: [{ label: 'Overwhelmed', score: 1 }, { label: 'Unsure', score: 2 }, { label: 'Fairly okay', score: 3 }, { label: 'Optimistic', score: 4 }] }
  ];

  currentIndex = 0;
  selectedScores: number[] = [];
  finished = false;

  get currentQuestion(): Question {
    return this.questions[this.currentIndex];
  }

  get progress(): number {
    return (this.selectedScores.length / this.questions.length) * 100;
  }

  get totalScore(): number {
    return this.selectedScores.reduce((sum, score) => sum + score, 0);
  }

  get resultTitle(): string {
    if (this.totalScore <= 9) return 'Take things gently';
    if (this.totalScore <= 14) return 'Make a little room to reset';
    return 'You seem to have found a steady rhythm';
  }

  get resultMessage(): string {
    if (this.totalScore <= 9) return 'It may help to pause, choose one small task, and speak with someone you trust if things feel heavy.';
    if (this.totalScore <= 14) return 'A short break, a glass of water, or a few minutes away from screens could help you reset.';
    return 'Keep making space for the habits and people that help you feel grounded.';
  }

  choose(score: number): void {
    this.selectedScores[this.currentIndex] = score;
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex += 1;
    } else {
      this.finished = true;
    }
  }

  restart(): void {
    this.currentIndex = 0;
    this.selectedScores = [];
    this.finished = false;
  }
}
