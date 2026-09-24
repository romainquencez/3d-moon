export interface LandingSite {
  id: string;
  name: string;
  color: number;
  year: number;
  lat: number;
  lon: number;
  flag: string;
  wikipedia: string;
  date: string; // landing date (UTC), ISO format
  agency: string;
  type: string;
  region: string;
  crew?: string[];
  description: string;
}
