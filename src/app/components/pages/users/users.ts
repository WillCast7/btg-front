import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { BasicTableComponent } from "../../../shared/basic-table/basic-table.component";
import { RestApiService } from '../../../services/rest-api.service';
import { UserInterface } from '../../../models/user-interface';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [BasicTableComponent],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {
  columns = ['id', 'nombres', 'telefono', 'monto', 'correo'];
  names = ['ID', 'Nombres', 'Telefono', 'Monto', 'Correo'];
  dataSource: UserInterface[] = [];

  constructor(
    private readonly restService: RestApiService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.getData();
  }

  getData() {
    this.restService.getRequest("/user").subscribe({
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
