import { ChangeDetectorRef, Component } from '@angular/core';
import { BasicTableComponent } from "../../../shared/basic-table/basic-table.component";
import { RestApiService } from '../../../services/rest-api.service';
import { TransactionInterface } from '../../../models/transaction-interface';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-transactions',
  imports: [BasicTableComponent,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css'
})
export class Transactions {
  columns = ['id', 'tipo', 'fcreacion', 'usuario.nombres', 'usuario.correo'];
  names = ['ID', 'Tipo', 'Fecha de Creación', 'Usuario', 'Correo'];
  dataSource: TransactionInterface[] = [];

  constructor(
    private readonly restService: RestApiService,
    private cd: ChangeDetectorRef,
    private readonly router: Router
  ) {}

  ngOnInit() {
    this.getData();
  }

  getData() {
    this.restService.getRequest("/transaction").subscribe({
      next: (objData) => {
        this.dataSource = objData.data;
        this.cd.detectChanges();
      },
      error: (error) => console.log(error.error.message),
      complete: () => console.info('transaction complete'),
    });
  }

  onTableAction(row: any) {
    console.log('Fila seleccionada:', row);
  }

  redirectToUsers() {
    this.router.navigate(['/users']);
  }
}
