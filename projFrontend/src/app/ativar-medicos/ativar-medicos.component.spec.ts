import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtivarMedicosComponent } from './ativar-medicos.component';

describe('AtivarMedicosComponent', () => {
  let component: AtivarMedicosComponent;
  let fixture: ComponentFixture<AtivarMedicosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AtivarMedicosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AtivarMedicosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
