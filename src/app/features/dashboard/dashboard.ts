import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Asset {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  image: string;
  price_change_percentage_24h: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  assets: Asset[] = [];
  filteredAssets: Asset[] = [];
  searchText: string = '';
  
  // Variables de Estado
  isPrivate: boolean = false;
  selectedCurrency: string = 'USD';
  exchangeRate: number = 1; // 1 para USD, 1200 para ARS
  totalBalanceUSD: number = 12450;

  ngOnInit() {
    // Datos iniciales (Luego estos vendrán de una API)
    this.assets = [
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', current_price: 65230.50, image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png', price_change_percentage_24h: 2.5 },
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', current_price: 3450.12, image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png', price_change_percentage_24h: -1.2 },
      { id: 'solana', name: 'Solana', symbol: 'SOL', current_price: 145.80, image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png', price_change_percentage_24h: 5.8 }
    ];
    this.filteredAssets = [...this.assets];
  }

  // Lógica del Buscador
  filterCoins() {
    const search = this.searchText.toLowerCase();
    this.filteredAssets = this.assets.filter(coin => 
      coin.name.toLowerCase().includes(search) || 
      coin.symbol.toLowerCase().includes(search)
    );
  }

  // Cambiar visibilidad del dinero
  togglePrivacy() {
    this.isPrivate = !this.isPrivate;
  }

  // Cambiar entre USD y ARS
  changeCurrency(currency: string) {
    this.selectedCurrency = currency;
    this.exchangeRate = (currency === 'ARS') ? 1200 : 1;
  }
}