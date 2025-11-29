import React from 'react';

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  MAP = 'MAP',
  ADVISOR = 'ADVISOR',
  SCANNER = 'SCANNER',
  COMMUNITY = 'COMMUNITY',
  PROFILE = 'PROFILE',
}

export type Language = 'bn' | 'en';

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  rain: number;
  windSpeed: number;
  location: string;
  forecast: number[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Transaction {
  id: number;
  date: string;
  type: 'income' | 'expense';
  category: string;
  name: string;
  amount: number;
  details: string;
}

export interface FarmerProfile {
  username: string;
  name: string;
  contact: string;
  profit: number;
  badgeName?: string;
  badgeColor?: string;
}

export interface CropAnalysisResult {
  status: string;
  color: string;
  advice: string[];
  confidence: string;
}

// Augment window for Leaflet
declare global {
  interface Window {
    L: any;
  }
}