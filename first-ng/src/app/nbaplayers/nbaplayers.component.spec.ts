import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NbaplayersComponent } from './nbaplayers.component';

describe('NbaplayersComponent', () => {
  let component: NbaplayersComponent;
  let fixture: ComponentFixture<NbaplayersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NbaplayersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NbaplayersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
