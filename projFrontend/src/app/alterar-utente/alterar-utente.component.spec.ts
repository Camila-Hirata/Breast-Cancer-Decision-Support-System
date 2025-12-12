import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlterarUtenteComponent } from './alterar-utente.component';

describe('AlterarUtenteComponent', () => {
  let component: AlterarUtenteComponent;
  let fixture: ComponentFixture<AlterarUtenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlterarUtenteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlterarUtenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
