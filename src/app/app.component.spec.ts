import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppComponent] }).compileComponents();
  });

  it('creates the quiz', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('starts with the first wellbeing question', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('How has your energy been today?');
  });

  it('moves forward after an answer is selected', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const component = fixture.componentInstance;
    component.choose(3);
    expect(component.currentIndex).toBe(1);
    expect(component.selectedScores).toEqual([3]);
  });

  it('shows a result after the final answer', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const component = fixture.componentInstance;
    for (let index = 0; index < component.questions.length; index += 1) {
      component.choose(4);
    }
    expect(component.finished).toBeTrue();
    expect(component.resultTitle).toContain('steady rhythm');
  });

  it('can restart a completed check-in', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const component = fixture.componentInstance;
    component.choose(2);
    component.restart();
    expect(component.currentIndex).toBe(0);
    expect(component.selectedScores.length).toBe(0);
    expect(component.finished).toBeFalse();
  });
});
