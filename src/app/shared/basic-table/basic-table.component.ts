import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {MatTableModule} from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { PageableInitializer, PageableInterface } from '../../models/pageable-interface';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';




@Component({
  selector: 'app-basic-table',
  imports: [
    MatIconModule,
    MatTableModule,
    FormsModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule
],
  templateUrl: './basic-table.component.html',
  styleUrl: './basic-table.component.css'
})
export class BasicTableComponent {
  @Output() action: EventEmitter<any> = new EventEmitter();

clickOption(row: any) {
  this.action.emit(row);
}
  activeRule: string = '';
  searched: boolean = false;
  valueSearch: string = '';

  maxPage: number = 1;
  
  pages: number[] = [10, 20, 50, 100];
  pageableData: PageableInterface = PageableInitializer;
  displayedColumns: string[] = [];
  displayedNames: string[] = [];
  displayedTitle: string = "";
  displayedSubtitle: string = "";
  dataSource: any = []; 

  @Input() set title(title: string) {
    this.displayedTitle = title;
  }


  @Input() set subtitle(setSubtitle: string) {
    this.displayedSubtitle = setSubtitle;
  }

  @Input() set columns(columns: string[]) {
    this.displayedColumns = columns;
  }

  @Input() set names(names: string[]) {
    this.displayedNames = names;
  }

  @Input() set data(data: any) {
    this.dataSource = data;
  }

  @Input() set pageable(pageable: PageableInterface) {
    this.pageableData = pageable;
  }


}
