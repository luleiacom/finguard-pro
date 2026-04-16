import { Injectable } from '@angular/core';
import axios from 'axios';
import { Asset } from '../interfaces/asset.interface';

@Injectable({
  providedIn: 'root'
})
export class CryptoService {
  private axiosClient = axios.create({
    baseURL: 'https://api.coingecko.com/api/v3',
  });

  async getTopAssets(): Promise<Asset[]> {
    try {
      const response = await this.axiosClient.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: 10,
          page: 1
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error financiero:', error);
      return [];
    }
  }
}