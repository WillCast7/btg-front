import { ChangeDetectorRef, Component } from '@angular/core';
import { BasicTableComponent } from "../../../shared/basic-table/basic-table.component";
import { RestApiService } from '../../../services/rest-api.service';
import { TransactionInterface } from '../../../models/transaction-interface';

@Component({
  selector: 'app-transactions',
  imports: [BasicTableComponent],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css'
})
export class Transactions {
 columns = ['id', 'nombres', 'telefono', 'monto', 'correo'];
  names = ['ID', 'Nombres', 'Telefono', 'Monto', 'Correo'];
  dataSource: TransactionInterface[] = [];

  constructor(
    private readonly restService: RestApiService,
    private cd: ChangeDetectorRef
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

}
