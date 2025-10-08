import { ChangeDetectorRef, Component, Inject, OnInit, signal } from '@angular/core';
import { RestApiService } from '../../../services/rest-api.service';
import { FoundsInterface } from '../../../models/founds-interface';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TransactionInterface } from '../../../models/transaction-interface';
import { UserInterface } from '../../../models/user-interface';

@Component({
  selector: 'app-create-transaction',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './create-transaction.html',
  styleUrl: './create-transaction.css'
})
export class CreateTransaction implements OnInit {
  
  fondos: FoundsInterface[] = [];
  selectedFondo = signal<FoundsInterface | null>(null);
  montoMin = signal<number>(0);
  data: TransactionInterface | null = null;

  constructor(
    public dialogRef: MatDialogRef<CreateTransaction>,
    @Inject(MAT_DIALOG_DATA) public dataUser: UserInterface | null,
    private readonly restService: RestApiService,
    private cd: ChangeDetectorRef
  ) {
    
  }
  
  transactionForm!: FormGroup;

  ngOnInit(): void {
    this.getData();
    this.transactionForm = new FormGroup({
      monto: new FormControl( '', [Validators.required, Validators.min(1)]),
      tipo: new FormControl('', [Validators.required]),
      fondo: new FormControl('', [Validators.required]),
      usuario: new FormControl(this.dataUser?.id)
    });
  }


  getData() {
    this.restService.getRequest("/founds").subscribe({
      next: (objData) => {
        this.fondos = objData.data;
        this.cd.detectChanges();
      },
      error: (error) => console.log(error.error.message),
      complete: () => console.info('transaction complete'),
    });
  }

  onCancel() {
    // Logic to handle cancel action
  }

  onSubmit() {
    if (!this.transactionForm.valid) {
      alert("Formulario inválido. Por favor, revise los campos.");
      return;
    }

     this.restService.postRequest("/transaction", this.transactionForm.value).subscribe({
      next: (response) => {
        console.log("Transaction created/updated successfully:", response);
        alert("Transacción creada/actualizada exitosamente.");
      },
      error: (error) => {
        console.error("Error creating/updating transaction:", error);
        alert("Error al crear/actualizar la transacción. Por favor, intente nuevamente.");
      }
    });
    this.dialogRef.close({form: this.transactionForm.value});
  }
  

  onFondoChange(fondoId: number) {
      const selected = this.fondos.find(fondo => fondo.id === fondoId) || null;
      this.selectedFondo.set(selected);
      this.montoMin.set(selected ? selected.montomin : 0);  
  }
}
