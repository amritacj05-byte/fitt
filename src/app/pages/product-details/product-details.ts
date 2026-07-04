import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  product: any = null;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private cdr:ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.route.params.subscribe(params => {

      const id = Number(params['id']);

     this.api.getProductById(id).subscribe((res: any) => {
  this.product = res;
  this.cdr.detectChanges();
});

    });

  }

}