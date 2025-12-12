import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistarMedicosComponent } from './registar-medicos.component';

describe('RegistarMedicosComponent', () => {
  let component: RegistarMedicosComponent;
  let fixture: ComponentFixture<RegistarMedicosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegistarMedicosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RegistarMedicosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
