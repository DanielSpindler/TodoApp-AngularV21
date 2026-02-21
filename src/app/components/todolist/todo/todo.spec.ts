import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Todo } from './todo';
import { provideRouter, ActivatedRoute } from '@angular/router';
import { TodoService } from '../todo.service';
import { signal } from '@angular/core';

describe('Todo', () => {
  let component: Todo;
  let fixture: ComponentFixture<Todo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Todo],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { params: { id: '1' } } }
        },
        {
          provide: TodoService,
          useValue: {
            todosExposed: signal([
              { id: 1, title: 'Test Todo', description: 'desc', status: false, deadline: '2025-01-01' }
            ]),
            saveTodos: () => { },
            updateStatus: () => { },
            deleteTodo: () => { },
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Todo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should display todo title', () => {
    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('Test Todo');
  });
});