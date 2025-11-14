import UserRepository from "./userrepository";
import {User} from "./types/user";

export class UserService {
  repo: UserRepository;
  
  constructor(repo: UserRepository) {
    this.repo = repo;
  }

  getFullNames(): string[] {
    const users = this.repo.getAll();
    const names = [];

    for (const user of users) {
      names.push(`${user.firstName} ${user.lastName}`);
    }

    return names;
  }

  // método 1: obtener mayores de edad
   getLegalAge(): User[]{
    const users = this.repo.getAll();
    const legalUsers: User[] = [];

    for(const user of users){
      if(user.age > 17){
        legalUsers.push(user);
      }
    }
    return legalUsers;

  }
  // método 2: obtener menores de edad
  getUnderAge(): User[]{
    const users = this.repo.getAll();
    const underAge: User[] = [];

    for(const user of users){
      if(user.age < 18){
        underAge.push(user);
      }
    }
    return underAge;
  }

}

