import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarRecomendacoesComponent } from './listar-recomendacoes.component';

describe('ListarRecomendacoesComponent', () => {
  let component: ListarRecomendacoesComponent;
  let fixture: ComponentFixture<ListarRecomendacoesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListarRecomendacoesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListarRecomendacoesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
