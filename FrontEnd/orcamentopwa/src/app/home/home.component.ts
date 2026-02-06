import { Component } from '@angular/core';
import { User } from '../models';
import { AccountService } from '../services/account.service';
import { ChartConfiguration } from 'chart.js';
import { CaixaService } from '../services/caixa.service';
import { TotalDeCreditoEDebito } from '../models/totalDeCreditoEDebito';
import { AlertService } from '../services/alert.service';
import { TotalPorMesDasContas } from '../models/totalPorMesDasContas';

@Component({ templateUrl: 'home.component.html' })
export class HomeComponent {
    user: User;
    Credito:number;
    Debito: number; 
    lstTotais: TotalPorMesDasContas[];
    busy:boolean = false;

    constructor(private accountService: AccountService
                
    ) {
        this.user = this.accountService.userValue;
     }
    ngOnInit(): void {
     
    }

  
}