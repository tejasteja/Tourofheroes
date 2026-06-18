import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from "@angular/router";
import { StudentDetailsService } from '../student-details.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive,RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.less'
})
export class HeaderComponent implements OnInit {

  studentData = inject(StudentDetailsService)

  ngOnInit(): void {
    console.log(this.studentData.studentData.subscribe({
      next:(x)=>{
        // console.log(x);
        
      }
    }));
  }


}
