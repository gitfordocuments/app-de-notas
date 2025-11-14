import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksAPIPage } from './task-api.page';

describe('TasksAPIPage', () => {
  let component: TasksAPIPage;
  let fixture: ComponentFixture<TasksAPIPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      
    }).compileComponents(); 
    
    fixture = TestBed.createComponent(TasksAPIPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});