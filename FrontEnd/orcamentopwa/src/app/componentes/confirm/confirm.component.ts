import { Component, Inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { confirmDialogData } from 'src/app/models/confirm-dialog-data'; 

@Component({
  selector: 'app-confirm',
  standalone: true,
  imports: [MatIconModule,MatDialogModule],
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.css']
})
export class ConfirmComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data:confirmDialogData){

  }

  ngOnInit(): void {
      
  }

}
