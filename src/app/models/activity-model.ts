import { ActivityTypeModel } from './activity-type-model';
import { MonitorModel } from './monitor-model';

export class ActivityModel {
  id: number;
  activity_type: ActivityTypeModel;
  monitors: MonitorModel[];
  date_start: string;
  date_end: string;

  constructor(id: number, activity_type: ActivityTypeModel, monitors: MonitorModel[],
              date_start: string, date_end: string) {
    this.id = id;
    this.activity_type = activity_type;
    this.monitors = monitors;
    this.date_start = date_start;
    this.date_end = date_end;
  }
}