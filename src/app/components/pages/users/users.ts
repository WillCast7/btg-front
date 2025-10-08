import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { BasicTableComponent } from "../../../shared/basic-table/basic-table.component";
import { RestApiService } from '../../../services/rest-api.service';
import { UserInterface } from '../../../models/user-interface';
import { MatDialog } from '@angular/material/dialog';
import { CreateTransaction } from '../../dialogs/create-transaction/create-transaction';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [BasicTableComponent,
    MatCardModule,
    MatIconModule,
    MatButtonModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {
  columns = ['id', 'nombres', 'telefono', 'monto', 'correo'];
  names = ['ID', 'Nombres', 'Telefono', 'Monto', 'Correo'];
  dataSource: UserInterface[] = [];
  readonly dialog = inject(MatDialog);
   
  constructor(
    private readonly restService: RestApiService,
    private cd: ChangeDetectorRef,
    private readonly router: Router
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

   onTableAction(row?: UserInterface){
      
      const dialogRef = this.dialog.open(CreateTransaction, {
        width: '60%', 
        height: '80%',
        maxWidth: '90vw',
        maxHeight: '90vh',
        data: row
      });
  
      dialogRef.afterClosed().subscribe(result => {
          this.getData();
      }); 
  }

  redirectToTransactions() {
    this.router.navigate(['/transactions']);
  }
}
