import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, ReplaySubject } from 'rxjs';
import { MonitorModel } from '../models/monitor-model';
import { API_URL } from '../api-config';

@Injectable({
  providedIn: 'root'
})
export class MonitorService {
  private url = `${API_URL}/monitors`;

  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnMonitors: Observable<any> = this.updateSubject.asObservable();

  constructor(private http: HttpClient) { }

  getMonitors(): Observable<MonitorModel[]> {
    return this.http.get<MonitorModel[]>(this.url);
  }

  addMonitor(monitor: MonitorModel): Observable<MonitorModel> {
    return this.http.post<MonitorModel>(this.url, monitor);
  }

  updateMonitor(monitor: MonitorModel): Observable<MonitorModel> {
    return this.http.put<MonitorModel>(`${this.url}/${monitor.id}`, monitor);
  }

  deleteMonitor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  notifyUpdateMonitors(data: any) {
    this.updateSubject.next(data);
  }
}