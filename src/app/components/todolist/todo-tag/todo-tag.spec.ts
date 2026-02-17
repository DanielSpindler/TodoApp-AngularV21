import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoTag } from './todo-tag';

describe('TodoTag', () => {
  let component: TodoTag;
  let fixture: ComponentFixture<TodoTag>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoTag]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoTag);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
