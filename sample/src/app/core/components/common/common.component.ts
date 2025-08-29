import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';


export interface Row {
  firstName: string;
  id: number;
  roleId: number;
  email: string;
}

@Component({
  selector: 'app-common',
  templateUrl: './common.component.html',
  styleUrls: ['./common.component.scss']
})
export class CommonComponent implements OnChanges {

  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;
  @Input() rowList!: Row[];
  @Input() colList!: string[];
  @Output() sendData: EventEmitter<string> = new EventEmitter()
  @Output() employeeData: EventEmitter<any> = new EventEmitter()
  mtDataSource: MatTableDataSource<any>;
  id!: number;
  firstName!: string;

  constructor() {
    this.mtDataSource = new MatTableDataSource();

  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    if (changes['rowList']?.currentValue.length) {
      this.mtDataSource.data = this.rowList;
      this.mtDataSource.sort = this.sort;
      this.mtDataSource.paginator = this.paginator;
    }
  }

  sortColumn(sort: Sort) {
    if (sort.direction) {
      this.mtDataSource.sort = this.sort;
    }
  };

  send() {
    this.sendData.emit("Message from the Child Component");
  };

  onAdd() {
    let empObj = {
      id: this.id,
      firstName: this.firstName
    };
    this.employeeData.emit(empObj);
  }
}
