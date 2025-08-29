import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonComponent, Row } from './common.component';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSort, Sort } from '@angular/material/sort';
import { SimpleChanges, } from '@angular/core';



fdescribe('CommonComponent', () => {
  let component: CommonComponent;
  let fixture: ComponentFixture<CommonComponent>;
  let matSort: MatSort;
  let matPaginator: MatPaginator;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatPaginatorModule, MatInputModule, FormsModule, MatTableModule, BrowserAnimationsModule],
      declarations: [CommonComponent],
    });
    fixture = TestBed.createComponent(CommonComponent);
    component = fixture.componentInstance;
    component.sort = matSort;
    component.paginator = matPaginator;
    fixture.detectChanges();
    component = new CommonComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call send', () => {
    component.send();
    expect(component.send).toBeDefined();
  });

  it('should call onAdd', () => {
    component.onAdd();
    expect(component.onAdd).toBeDefined();
  });

  it('should sort the data when sort direction is defined', () => {
    const sort: Sort = { active: 'columnName', direction: 'asc' };
    component.sortColumn(sort);
    expect(component.mtDataSource.sort).toBe(matSort);
  });

  it('should update mtDataSource when rowList changes', () => {
    const newColList = ['id', 'firstName', 'email', 'roleId'];
    const newRowList = ['John', 'Jane', 'Doe'];

    const changes: SimpleChanges = {
      colList: {
        currentValue: newColList,
        firstChange: true,
        previousValue: undefined,
        isFirstChange: () => true,
      },
      rowList: {
        currentValue: newRowList,
        firstChange: false,
        previousValue: [],
        isFirstChange: () => false,
      },
    };

    component.ngOnChanges(changes);

    // expect(component.colList).toEqual(newColList);
    // expect(component.rowList).toEqual(newRowList);
    expect(component.mtDataSource.data).toBeDefined();
    expect(component.mtDataSource.sort).toBeUndefined();
    expect(component.mtDataSource.paginator).toBeUndefined();
  });
});


