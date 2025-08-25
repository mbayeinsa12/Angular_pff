// src/app/services/notification.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Notification } from '../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications = new BehaviorSubject<Notification[]>([]);
  notifications$ = this.notifications.asObservable();

  show(message: string, type: 'success' | 'error' | 'info' | 'warning'): void {
    const notification: Notification = {
      id: Date.now(),
      message,
      type
    };
    const currentNotifications = this.notifications.value;
    this.notifications.next([...currentNotifications, notification]);
    setTimeout(() => this.remove(notification.id), 5000);
  }

  remove(id: number): void {
    const currentNotifications = this.notifications.value;
    this.notifications.next(currentNotifications.filter(n => n.id !== id));
  }
}
