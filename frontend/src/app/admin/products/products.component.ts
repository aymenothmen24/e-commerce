import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Product, Category } from 'src/app/models/models';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = true;
  showModal = false;
  saving = false;
  formError = '';
  editingId: number | null = null;
  form: FormGroup;
  originalImage: string | null = null;
  constructor(private productService: ProductService, private fb: FormBuilder) {
    this.form = this.fb.group({
      name:          ['', Validators.required],
      description:   [''],
      price:         [null, [Validators.required, Validators.min(0.01)]],
      discountPrice: [null],
      stock:         [0,   [Validators.required, Validators.min(0)]],
      categoryId:    ['',  Validators.required],
      images:        [Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
    this.productService.getCategories().subscribe(c => this.categories = c);
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(data =>{
        { this.products = data; this.loading = false; }
    });
  }

  openModal(): void {
    this.editingId = null;
    this.formError = '';
    this.showModal = true;
  }

  closeModal(): void { this.showModal = false; this.formError = ''; }

  editProduct(p: Product): void {
    this.editingId = p.id;
    this.originalImage = p.images || null; // On sauvegarde l'image existante

    this.form.patchValue({
      name: p.name, 
      description: p.description,
      price: p.price, 
      discountPrice: p.discountPrice ?? null,
      stock: p.stock, 
      categoryId: p.category?.id,
      images: '' // Un input type="file" ne peut pas être pré-rempli par sécurité
    });
    this.formError = '';
    this.showModal = true;
  }

  saveProduct(): void {
    if (this.form.invalid) return;
    this.saving = true;
    this.formError = '';

    // 1. On capture physiquement le fichier depuis l'input HTML (sans toucher au code HTML)
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = fileInput?.files?.[0];

    // 2. Fonction interne qui envoie les données au Backend une fois l'image prête
    const performSave = (base64Image: string | null) => {
        const payload = { ...this.form.value };
        
        // On remplace le 'fakepath' par la vraie image en texte Base64 (ou l'ancienne image)
        if (base64Image) {
            payload.images = base64Image;
        } else if (this.originalImage) {
            payload.images = this.originalImage;
        } else {
            payload.images = null;
        }

        const obs = this.editingId
          ? this.productService.updateProduct(this.editingId, payload)
          : this.productService.createProduct(payload);
          
        obs.subscribe({
          next: () => { this.saving = false; this.closeModal(); this.loadProducts(); },
          error: (err: any) => { this.formError = err.error?.message || 'Erreur'; this.saving = false; }
        });
    };

    // 3. Si un fichier a été sélectionné, on le convertit en texte (Base64) puis on sauvegarde
    if (file) {
        const reader = new FileReader();
        reader.onload = () => performSave(reader.result as string);
        reader.readAsDataURL(file);
    } else {
        // Si aucun fichier n'a été choisi (ex: on modifie juste le prix), on sauvegarde tel quel
        performSave(null);
    }
  }

  deleteProduct(id: number): void {
    if (!confirm('Supprimer ce produit ?')) return;
    this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
  }
}