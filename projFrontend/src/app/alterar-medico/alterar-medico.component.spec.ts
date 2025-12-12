import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlterarMedicoComponent } from './alterar-medico.component';

describe('AlterarMedicoComponent', () => {
  let component: AlterarMedicoComponent;
  let fixture: ComponentFixture<AlterarMedicoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlterarMedicoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlterarMedicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
