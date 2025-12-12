import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtivarUtentesComponent } from './ativar-utentes.component';

describe('AtivarUtentesComponent', () => {
  let component: AtivarUtentesComponent;
  let fixture: ComponentFixture<AtivarUtentesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AtivarUtentesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AtivarUtentesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
