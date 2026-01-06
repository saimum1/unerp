import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Permissionlist } from './permissionlist';

describe('Permissionlist', () => {
  let component: Permissionlist;
  let fixture: ComponentFixture<Permissionlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Permissionlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Permissionlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
