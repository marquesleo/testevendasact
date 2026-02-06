import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first, map } from 'rxjs';
import { Branch } from 'src/app/models/branch';
import { Client } from 'src/app/models/client';
import { ItemOrder } from 'src/app/models/itemOrder';
import { Order } from 'src/app/models/order';
import { CreateOrder } from 'src/app/models/orderRequest';
import { CreateItemOrder } from 'src/app/models/CreateItemRequest';
import { Product } from 'src/app/models/product';
import { AlertService } from 'src/app/services/alert.service';
import { BranchService } from 'src/app/services/branch.service';
import { ClientService } from 'src/app/services/client.service';
import { OrderService } from 'src/app/services/order.service';
import { ProductService } from 'src/app/services/product.service';
import { UpdateOrderRequest} from 'src/app/models/updateOrderRequest';
import { UpdateItemOrderRequest } from 'src/app/models/UpdateItemOrderRequest';

@Component({
  selector: 'app-ordecrud',
  templateUrl: './ordecrud.component.html',

})
export class OrdecrudComponent implements OnInit {

    form: FormGroup;
    id: string;
    isAddMode: boolean;
    isOptionSelected:boolean = false;
    dataLancamento: Date;
    loading = false;
    submitted = false;
    ValorSelecionado: number = 0;
    statusList = [
      { value: '0', viewValue: 'Cancel' },
      { value: '1', viewValue: 'NoCancel' },
    ]
    clients: Client[] = [];
    branchs: Branch[] = [];
    products: Product[] = [];
    itemOrders: ItemOrder[] = [];
    orderGlobal: Order = new Order();
    constructor(
      private formBuilder: FormBuilder,
      private route: ActivatedRoute,
      private router: Router,
      private orderService: OrderService,
      private clientService: ClientService,
      private branchService:BranchService,
      private produtoService:ProductService,
      private alertService: AlertService  
  ) {}
    get f() { return this.form.controls; }
  
    ngOnInit(): void {
  
      this.dataLancamento = new Date();
  
  
      this.id = this.route.snapshot.params['id'];
      var clients = this.clientService.getAll().subscribe((clients:any[]) => {;
       clients.forEach((c:any)=> {
        var client:Client = new Client();
        client.id = c.id;
        client.name = c.name;
        this.clients.push(client);
       })}) ;

      var branchs = this.branchService.getAll().subscribe((branchs:any[]) => {
          branchs.forEach((c:any)=> {
           var branch:Branch = new Branch();
           branch.id = c.id;
           branch.name = c.name;
           this.branchs.push(branch);
       })})


       this.produtoService.getAll().subscribe((products: any[]) => {
        products.forEach(c => {
           const product = new Product();
           product.id = c.id;
          product.name = c.name;
          this.products.push(product);
  });
});
  
      this.isAddMode = !this.id;
     
      const hoje = new Date().toISOString().substring(0, 10);

      this.form = this.formBuilder.group({
         orderDate: [hoje, Validators.required],
         clientId:[null,Validators.compose([
            Validators.required
         ])],
          branchId: [null,Validators.compose([
            Validators.required
         ])],
         status: [{ value: null}],
         sellNumber: [0,Validators.compose([
          Validators.minLength(1),
          Validators.required
         ])],
         productId:[null,Validators.compose([
            Validators.required
         ])],
         price: [0,Validators.compose([
          Validators.minLength(1),
          Validators.required
         ])],
         quantity: [0,Validators.compose([
          Validators.minLength(1),
          Validators.required
         ])],
          discount: [0,Validators.compose([
          Validators.minLength(1),
          Validators.required
         ])],
        });
  
     //this.form.get('subcategoria')?.setValue(null);
 
      if (!this.isAddMode) {
        this.orderService.getById(this.id)
            .pipe(first())
            .subscribe(x => {
              const dataFormatada = new Date(x.orderDate).toISOString().substring(0, 10);
              this.form.patchValue({ ...x, orderDate: dataFormatada });
              x.itemOrders.forEach((item) => {
                const itemOrder: ItemOrder = {
                  id: item.id,
                  orderId: item.orderId,
                  item: item.item,
                  productId: item.productId,
                  productName: item.productName,
                  quantity: item.quantity,
                  price: item.price,
                  discount: item.discount,
                  total: (item.price * item.quantity) - item.discount,
                  isDeleting: false
                };
                this.itemOrders.push(itemOrder);
              }

              );    
          }); 
       }
  }  
  
  
    onSubmit() {
      this.submitted = true;
  
  //reset alerts on submit
      this.alertService.clear();
  
  // stop here if form is invalid
      if (this.form.invalid) {
         return;
      }
  
    this.loading = true;
      if (this.isAddMode) {
           this.createOrder();
        } else {
           this.updateOrder();  //
       }
  }
  
   convertToISO(date: string): string {
    const [day, month, year] = date.split('-');
    return `${year}-${month}-${day}`;
  }

  removeItem(index: number) {
    this.itemOrders.splice(index, 1);
  }
  
  addItem() {
    const productId = this.form.value.productId;
    const product = this.products.find(p => p.id === productId);
    if (product) {
      const itemOrder: ItemOrder = {
        id: '',
        orderId: '',
        item: this.itemOrders.length + 1,
        productId: product.id,
        productName: product.name,
        quantity: this.form.value.quantity,
        price: this.form.value.price,
        discount: this.form.value.discount,
        total: (this.form.value.price * this.form.value.quantity) - this.form.value.discount,
        isDeleting: false

      };
      this.itemOrders.push(itemOrder);
    }
  }
  
  private updateOrder() {
     var order: UpdateOrderRequest = {
      sellNumber: 0,
      orderDate: new Date(),
      clientId: '',
      branchId: '',
      status: 0,
      items: []
    };
      
    console.log(this.form.value);
   
    order.orderDate = this.form.value.orderDate,
    order.sellNumber = this.form.value.sellNumber,
    order.clientId = this.form.value.clientId;
    order.branchId = this.form.value.branchId;
    order.status = this.form.value.status;
    order.items = [];

  this.itemOrders.forEach((item, index) => {
    const itemRequest: UpdateItemOrderRequest = {
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        discount: item.discount,
        item: index + 1
      };
    order.items.push(itemRequest);
  });
 
  this.orderService.update(this.id,  order)
        .pipe(first())
        .subscribe({
            next: () => {
                this.alertService.success('Order updated successfully', { keepAfterRouteChange: true });
                this.router.navigate(['../'], { relativeTo: this.route });
            },
            error: error => {
                this.alertService.error(error.error ?? 'Erro ao atualizar pedido');
                this.loading = false;
            }
        });
  
  }

  private createOrder() {
  const order: CreateOrder = {
    sellNumber: this.form.value.sellNumber,
    clientId: this.form.value.clientId,
    branchId: this.form.value.branchId,
    status: this.form.value.status,
    orderDate: new Date(this.form.value.orderDate).toISOString(),
    items: []
  };

  this.itemOrders.forEach((item, index) => {
    const itemRequest: CreateItemOrder = {
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        discount: item.discount,
        item: index + 1
      };
    order.items.push(itemRequest);
  });

  this.orderService.create(order)
    .pipe(first())
    .subscribe({
      next: () => {
        this.alertService.success('Order created successfully', { keepAfterRouteChange: true });
        this.router.navigate(['../'], { relativeTo: this.route });
      },
      error: error => {
         this.alertService.error(error.error ?? 'Erro ao criar pedido');
        this.loading = false;
      }
    });
}
}
  
 



