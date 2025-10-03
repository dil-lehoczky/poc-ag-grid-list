import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

interface IRow {
  make: string;
  model: string;
  price: number;
  electric: boolean;
}

@Component({
  selector: 'app-table-list',
  imports: [AgGridAngular],
  template: `
    <ag-grid-angular [rowData]="rowData" [columnDefs]="colDefs" [defaultColDef]="defaultColDef" />
    <ag-grid-angular [rowData]="rowData" [columnDefs]="colDefs" [defaultColDef]="defaultColDef" />
    <ag-grid-angular [rowData]="rowData" [columnDefs]="colDefs" [defaultColDef]="defaultColDef" />
    <ag-grid-angular [rowData]="rowData" [columnDefs]="colDefs" [defaultColDef]="defaultColDef" />
    <ag-grid-angular [rowData]="rowData" [columnDefs]="colDefs" [defaultColDef]="defaultColDef" />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      overflow: auto;
      height: 100%;
      align-items: start;
    }

    ag-grid-angular {
      width: 100%;
      height: 320px;
      flex-shrink: 0;
    }
  `,
})
export class AppTableList {
  readonly tables = [];

  rowData: IRow[] = [
    { make: 'Tesla', model: 'Model Y', price: 64950, electric: true },
    { make: 'Ford', model: 'F-Series', price: 33850, electric: false },
    { make: 'Toyota', model: 'Corolla', price: 29600, electric: false },
    { make: 'Mercedes', model: 'EQA', price: 48890, electric: true },
    { make: 'Fiat', model: '500', price: 15774, electric: false },
    { make: 'Nissan', model: 'Juke', price: 20675, electric: false },
  ];

  // Column Definitions: Defines & controls grid columns.
  colDefs: ColDef<IRow>[] = [
    { field: 'make' },
    { field: 'model' },
    { field: 'price' },
    { field: 'electric' },
  ];

  defaultColDef: ColDef = {
    flex: 1,
  };
}
