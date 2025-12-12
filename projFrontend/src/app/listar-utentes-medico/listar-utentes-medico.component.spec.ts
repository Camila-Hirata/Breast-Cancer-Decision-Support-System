import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarUtentesMedicoComponent } from './listar-utentes-medico.component';

describe('ListarUtentesMedicoComponent', () => {
  let component: ListarUtentesMedicoComponent;
  let fixture: ComponentFixture<ListarUtentesMedicoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListarUtentesMedicoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListarUtentesMedicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
