import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarInqueritosComponent } from './listar-inqueritos.component';

describe('ListarInqueritosComponent', () => {
  let component: ListarInqueritosComponent;
  let fixture: ComponentFixture<ListarInqueritosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListarInqueritosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListarInqueritosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
