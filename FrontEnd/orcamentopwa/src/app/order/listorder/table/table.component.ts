import { Component, Input, OnInit } from '@angular/core';
import { TableColumn } from 'src/app/models/TableColumn';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent  {

  @Input() habilitaDetalhe: boolean = true;
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() busy: boolean = false;
  @Input() currentPage: number = 1;
  @Input() itemsPerPage: number = 15;

  @Input() detailRoute: string = 'detail';

  getFormattedValue(item: any, column: any): any {
    const value = item[column.field];
    if (!column.pipe) {
      return value;
    }
    if (column.pipe === 'boolean') {
       return value ? '✔️' : '❌'; // ou true/false
    }

    if (column.pipe === 'currency') {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: column.pipeArgs[0] || 'BRL',
      }).format(value || 0);
    }
    if (column.pipe === 'date') {
      const parsedDate = new Date(value);
      return parsedDate.toLocaleDateString('pt-BR');
    }
    return value;
  }


}
