import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Cart } from '../models/models';
import { CartService } from '../services/cart.service';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  addressForm: FormGroup;
  cart: Cart | null = null;
  loading = false;
  error = '';
  selectedPayment = 'COD';
  notes = '';

  paymentMethods = [
    { value: 'COD',    icon: '💵', label: 'Paiement à la livraison' },
    { value: 'CARD',   icon: '💳', label: 'Carte bancaire' },
    { value: 'PAYPAL', icon: '🅿️', label: 'PayPal' }
  ];

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {
    this.addressForm = this.fb.group({
      street:  ['', Validators.required],
      city:    ['', Validators.required],
      zipCode: ['', Validators.required],
      country: ['Tunisie', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cartService.loadCart().subscribe(c => this.cart = c);
    this.cartService.cart$.subscribe(c => this.cart = c);
  }

  placeOrder(): void {
    if (this.addressForm.invalid) return;
    this.loading = true;
    this.error = '';

    const payload = {
      shippingAddress: this.addressForm.value,
      paymentMethod: this.selectedPayment,
      notes: this.notes || null
    };

    this.orderService.checkout(payload).subscribe({
      next: (order) => {
        this.loading = false;
        this.router.navigate(['/orders', order.orderNumber]);
      },
      error: (err) => {
        this.error = err.error?.message || 'Erreur lors de la commande. Réessayez.';
        this.loading = false;
      }
    });
  }}
