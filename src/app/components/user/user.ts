import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { UserService } from '../../services/user-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModelUser } from '../../Models/model-user';

@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class User implements OnInit {

  constructor(private userService: UserService, private zone: NgZone, private cdr: ChangeDetectorRef) { }

  modelUser: ModelUser = {
    id: 0,
    firstName: '',
    lastName: '',
    date: '',
    gender: '',
    isActive: false,
    contact: '',
    address: '',
    email: '',
    password: '',
  }

  users: any[] = [];


  ngOnInit(): void {
    setTimeout(() => {
      this.getAllUsers(); // forcing change detection later
    }, 1000);

  }
  onSubmit() {
    // if (this.modelUser.id === 0) {
      // console.log('Before submit model', this.modelUser)
      this.addUser();
    // }
  }

  addUser(): void {
    debugger
    this.userService.addUser(this.modelUser).subscribe({
      next: (response: any) => {
        debugger;
        if (response.message === "User created successfully") {
          alert('User added successfully');
          this.getAllUsers();
          this.modelUser;
        }
      },
      error: (err: any) => {
        console.error('Error Adding User:', err);
        alert('An error occurred while adding the project');
      }
    });
  }

  getAllUsers() {
    this.userService.getAllUsers().subscribe(data => {
      this.users = data;
      this.cdr.detectChanges(); // manually tell Angular to refresh the view
    });

  }

  editUser(id: number) {
    // alert("Edit user id:" + id);
    this.resetModel();
    this.openModal();

    this.userService.editUser(id).subscribe(data => {
      this.modelUser = data;
      this.modelUser.date =  this.modelUser.date.split(' ')[0];
      this.cdr.detectChanges();
      // console.log('edit user data ', this.modelUser)
    })
    this.cdr.detectChanges();
  }
  deleteUser(id: number) {
    alert("delete user id:" + id);


    this.userService.deleteUser(id).subscribe({
      next: (response) => {
        debugger
        console.log('delete response')
        if (response.status === 200 || response.message === "User deleted successfully") {
          alert("user deleted successfully");
          this.getAllUsers();
        }
        else {
          alert("user not deleted")
        }
      },
      error: (err: any) => {
        alert("Error deleting user")
      }
    });
  }
  openModal() {
    // Get the modal element
    const modalElement = document.getElementById('myModal');

    // Check if the modal exists
    if (modalElement) {
      // Bootstrap attaches modal to window as 'bootstrap.Modal'
      const modal = new (window as any).bootstrap.Modal(modalElement);
      modal.show(); // Open the modal
    }
  }
  resetModel() {
    this.modelUser = {
      id: 0,
      firstName: '',
      lastName: '',
      date: '',
      gender: '',
      isActive: false,
      contact: '',
      address: '',
      email: '',
      password: '',
    };
  }


}
