import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DepartmentSelectionComponent } from './DepartmentSelection';
import { provideRouter } from '@angular/router';

describe('DepartmentSelectionComponent', () => {
  let component: DepartmentSelectionComponent;
  let fixture: ComponentFixture<DepartmentSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentSelectionComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have a list of medical departments', () => {
    expect(component.departments.length).toBeGreaterThan(0);
    expect(component.departments[0].name).toEqual('General Medicine');
  });

  it('should update selectedDepartment when a department is selected', () => {
    component.selectDepartment('pediatrics');
    expect(component.selectedDepartment).toEqual('pediatrics');
  });
});