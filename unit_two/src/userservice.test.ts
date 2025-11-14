import DB from "./db";
import { User } from "./types/user";
import UserRepository from "./userrepository";
import { UserService } from "./userservice";

describe('User Service', () => {
  it('should return an array of fullnames', () => {
    const mockDB = new DB();
    const userRepoMock = new UserRepository(mockDB);

    const getAllSpy = jest.spyOn(userRepoMock, 'getAll').mockImplementation(() => {
      return [{
        firstName: 'John',
        lastName: 'Doe'
      }, {
        firstName: 'Alice',
        lastName: 'Smith'
      }] as unknown as User[]
    });

    const userService = new UserService(userRepoMock);
    const names: string[] = userService.getFullNames();
    
    expect(userService.getFullNames).toBeDefined();
    expect(names).toBeDefined();
    expect(names).toHaveLength(2);

    expect(names[0]).toBe('John Doe');
    expect(names[1]).toBe('Alice Smith');

    expect(getAllSpy).toHaveBeenCalledTimes(1);
  });
});

// LegalAge Tests
  it("return only users with legal age +18", () => {
    const mockUsers: User[] = [
      { firstName: "Alice", lastName: "Doe", age: 22 } as User,
      { firstName: "Bob", lastName: "Smith", age: 25 } as User,
    ];
   
    const userRepoMock = new UserRepository(new DB());
    userRepoMock.getAll = jest.fn().mockReturnValue(mockUsers);

    const service = new UserService(userRepoMock);
    const legalUsers = service.getLegalAge();

    expect(legalUsers).toHaveLength(2);
    expect(legalUsers).toEqual([
      mockUsers[0],
      mockUsers[1],
    ]);
  });

  // UnderAge Tests
  it("return only users with underAge <18", () => {
    const mockUsers: User[] = [
      { firstName: "Charlie", lastName: "Newton", age: 17 } as User,
      { firstName: "Eddy", lastName: "Wong", age: 3 } as User,
    ];
  
    const userRepoMock = new UserRepository(new DB());
    userRepoMock.getAll = jest.fn().mockReturnValue(mockUsers);

    const service = new UserService(userRepoMock);
    const underAge = service.getUnderAge();

    expect(underAge).toHaveLength(2);
    expect(underAge).toEqual([
      mockUsers[0],
      mockUsers[1],
    ]);
  });



