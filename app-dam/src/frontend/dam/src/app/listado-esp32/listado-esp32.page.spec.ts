import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListadoEsp32Page } from './listado-esp32.page';

describe('ListadoEsp32Page', () => {
  let component: ListadoEsp32Page;
  let fixture: ComponentFixture<ListadoEsp32Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListadoEsp32Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
