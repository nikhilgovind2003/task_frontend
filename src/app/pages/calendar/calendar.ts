import { Component, inject, OnInit, signal } from '@angular/core';
import { TaskServices } from '../../services/task-services';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  tasks: any[];
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class Calendar implements OnInit {
  private taskService = inject(TaskServices);
  private router = inject(Router);

  viewDate = signal(new Date());
  calendarData = signal<any>({});
  days = signal<CalendarDay[]>([]);

  monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getCalendarTasks().subscribe({
      next: (res) => {
        this.calendarData.set(res);
        this.generateCalendar();
      },
      error: (err) => {
        console.error('Failed to load calendar tasks:', err);
        // Still generate calendar even if data fails
        this.generateCalendar();
      }
    });
  }

  generateCalendar() {
    const year = this.viewDate().getFullYear();
    const month = this.viewDate().getMonth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startDay = firstDayOfMonth.getDay();
    const daysInMonth = lastDayOfMonth.getDate();

    const calendarDays: CalendarDay[] = [];

    // Get tasks object
    const tasks = this.calendarData();

    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevMonthLastDay - i);
      calendarDays.push(this.createDay(d, false, today, tasks));
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      calendarDays.push(this.createDay(d, true, today, tasks));
    }

    // Next month days to fill 42 cells (6 rows)
    const remainingDays = 42 - calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      const d = new Date(year, month + 1, i);
      calendarDays.push(this.createDay(d, false, today, tasks));
    }

    this.days.set(calendarDays);
  }

  private createDay(date: Date, isCurrentMonth: boolean, today: Date, tasks: any): CalendarDay {
    // Format date as YYYY-MM-DD for key matching (timezone safe)
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;

    // Normalize date for "isToday" comparison
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);

    return {
      date,
      isCurrentMonth,
      isToday: compareDate.getTime() === today.getTime(),
      tasks: tasks[dateStr] || []
    };
  }

  changeMonth(delta: number) {
    const newDate = new Date(this.viewDate());
    newDate.setMonth(newDate.getMonth() + delta);
    this.viewDate.set(newDate);
    this.generateCalendar();
  }

  goToToday() {
    this.viewDate.set(new Date());
    this.generateCalendar();
  }

  backToTasks() {
    this.router.navigate(['/']);
  }

}
