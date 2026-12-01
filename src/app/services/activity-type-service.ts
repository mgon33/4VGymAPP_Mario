import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivityTypeModel } from '../models/activity-type-model';
import { API_URL } from '../api-config';

@Injectable({
  providedIn: 'root'
})
export class ActivityTypeService {
  private url = `${API_URL}/activity-types`;

  constructor(private http: HttpClient) { }

  getActivityTypes(): Observable<ActivityTypeModel[]> {
    return this.http.get<ActivityTypeModel[]>(this.url);
  }
}