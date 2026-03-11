import { Component } from '@angular/core';

@Component({
  selector: 'app-part-a',
  standalone: false,
  templateUrl: './part-a.html',
  styleUrl: './part-a.css',
})
export class PartA {
  studentId   = 'K234111389';
  studentName = 'Lê Thị Mỹ Hòa';   
  avatarUrl   = 'assets/avatar.jpg';
}
