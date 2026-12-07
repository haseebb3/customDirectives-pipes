import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PractivePipesComponent } from './practive-pipes.component';

describe('PractivePipesComponent', () => {
  let component: PractivePipesComponent;
  let fixture: ComponentFixture<PractivePipesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PractivePipesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PractivePipesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
