// 1️⃣ Interface for User structure
interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user"; // Union type
}

// 2️⃣ Generic Response Interface
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// 3️⃣ User Management Class
class UserService {
  private users: User[] = [];

  // Add User
  addUser(user: User): ApiResponse<User> {
    this.users.push(user);

    return {
      success: true,
      data: user,
      message: "User added successfully"
    };
  }

  // Get All Users
  getUsers(): ApiResponse<User[]> {
    return {
      success: true,
      data: this.users,
      message: "Users fetched successfully"
    };
  }

  // Get User by ID
  getUserById(id: number): ApiResponse<User | null> {
    const user = this.users.find(u => u.id === id) || null;

    return {
      success: true,
      data: user,
      message: user ? "User found" : "User not found"
    };
  }

  // Update User
  updateUser(id: number, updatedData: Partial<User>): ApiResponse<User | null> {
    const user = this.users.find(u => u.id === id);

    if (!user) {
      return {
        success: false,
        data: null,
        message: "User not found"
      };
    }

    Object.assign(user, updatedData);

    return {
      success: true,
      data: user,
      message: "User updated successfully"
    };
  }

  // Delete User
  deleteUser(id: number): ApiResponse<boolean> {
    const index = this.users.findIndex(u => u.id === id);

    if (index === -1) {
      return {
        success: false,
        data: false,
        message: "User not found"
      };
    }

    this.users.splice(index, 1);

    return {
      success: true,
      data: true,
      message: "User deleted successfully"
    };
  }
}

// 4️⃣ Usage
const userService = new UserService();

userService.addUser({
  id: 1,
  name: "Rehmat",
  email: "rehmat@gmail.com",
  role: "admin"
});

userService.addUser({
  id: 2,
  name: "Ali",
  email: "ali@gmail.com",
  role: "user"
});

console.log(userService.getUsers());
console.log(userService.getUserById(1));
console.log(userService.updateUser(2, { name: "Ali Khan" }));
console.log(userService.deleteUser(1));
