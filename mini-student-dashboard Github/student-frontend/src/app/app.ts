
import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Student } from './student';

// TypeScript Type
type StudentStatus = 'active' | 'inactive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private readonly apiUrl = 'http://localhost:8083/api/students';

  // Students data
  students = signal<Student[]>([]);
  loading = signal(false);
  message = signal('');

  // New student information
  newName: string = '';
  newGrade: number | null = null;

  // TypeScript Type example
  studentStatus: StudentStatus = 'active';

  constructor(private http: HttpClient) {}

  // Load students when Angular starts
  ngOnInit(): void {
    this.loadStudents();
  }

  // Get students from Spring Boot
  loadStudents(): void {
    this.loading.set(true);
    this.message.set('');

    this.http.get<Student[]>(this.apiUrl).subscribe({
      next: data => {
        this.students.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.message.set('Could not load students. Is Spring Boot running?');
        this.loading.set(false);
      }
    });
  }

  // Add a new student
  addStudent(): void {
    const name = this.newName.trim();
    const grade = this.newGrade;

    if (
      !name ||
      grade === null ||
      !Number.isInteger(grade) ||
      grade < 0 ||
      grade > 100
    ) {
      this.message.set('Enter a name and a grade between 0 and 100.');
      return;
    }

    this.http.post<Student>(this.apiUrl, { name, grade }).subscribe({
      next: createdStudent => {
        this.students.update(current => [
          ...current,
          createdStudent
        ]);

        this.newName = '';
        this.newGrade = null;
        this.message.set('Student added successfully!');
      },
      error: () => {
        this.message.set('Could not add student. Check the backend.');
      }
    });
  }

  // TypeScript Method
  getResult(grade: number): string {
    if (grade >= 50) {
      return 'Passed';
    } else {
      return 'Failed';
    }
  }
}
