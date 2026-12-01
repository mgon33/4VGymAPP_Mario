import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { formatDate } from '@angular/common';
import { Observable, ReplaySubject } from 'rxjs';
import { ActivityModel } from '../models/activity-model';
import { ActivityNewModel } from '../models/activity-new-model';
import { API_URL } from '../api-config';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private url = `${API_URL}/activities`;

  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnActivities: Observable<any> = this.updateSubject.asObservable();

  constructor(private http: HttpClient) { }

  getActivities(date: Date): Observable<ActivityModel[]> {
    const dateParam = formatDate(date, 'dd-MM-yyyy', 'en-US');
    return this.http.get<ActivityModel[]>(this.url, { params: { date: dateParam } });
  }

  addActivity(activity: ActivityNewModel): Observable<ActivityModel> {
    return this.http.post<ActivityModel>(this.url, activity);
  }

  updateActivity(activity: ActivityNewModel): Observable<ActivityModel> {
    return this.http.put<ActivityModel>(`${this.url}/${activity.id}`, activity);
  }

  deleteActivity(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  notifyUpdateActivities(data: any) {
    this.updateSubject.next(data);
  }
}