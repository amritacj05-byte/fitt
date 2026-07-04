import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ Only one imports
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {

    this.api.getProducts().subscribe((res: any) => {

      this.products = res.products.filter((item: any) =>
        item.category === 'groceries'
      );

    });

  }

}