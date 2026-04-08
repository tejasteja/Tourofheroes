import { inject } from "@angular/core";
import { LoaderService } from "./loader.service";
import { heroDetails } from "./hero";
import { StudentDetailsService } from "./student-details.service";

export class basePage {
    loaderService = inject(LoaderService)
    studentService = inject(StudentDetailsService)

    postData(heroDetails: heroDetails) {
       return this.studentService.postHeroData(heroDetails);
    }
}