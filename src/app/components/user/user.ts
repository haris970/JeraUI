import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class User implements OnInit {

  constructor(private userService: UserService) { }

  users: any;

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers() {
    try {

      this.userService.getAllUsers().subscribe(data => {
          debugger;
          console.log('user detail', data);
          this.users = data;
          console.log("fill or not",this.users)
        }
      );
    }
    catch (ex) {
      throw ex;
    }
  }

  editUser(id: number) {
    alert("Edit user id:"+ id);
  }
}
