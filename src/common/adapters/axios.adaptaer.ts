/* eslint-disable @typescript-eslint/no-unsafe-argument */
import axios, { AxiosInstance } from 'axios';
import { HttpAdapter } from '../interfaces/http-adapter.interface';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AxiosAdapter implements HttpAdapter {
  private axios: AxiosInstance = axios;
  async get<T>(url: string): Promise<T> {
    try {
      const { data } = await this.axios.get<T>(
        url,
        // 'https://pokeapi.co/api/v2/pokemon?limit=250',
      );
      return data;
    } catch (error) {
      throw new Error('This is an error - check logs', error);
    }
  }
}
