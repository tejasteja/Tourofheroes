import { inject } from "@angular/core";
import { heroDetails } from "./hero";
import { StudentDetailsService } from "./student-details.service";

export class basePage {
    studentService = inject(StudentDetailsService)

    postData(heroDetails: heroDetails) {
       return this.studentService.postHeroData(heroDetails);
    }
}