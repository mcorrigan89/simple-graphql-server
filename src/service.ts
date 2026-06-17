import { type DB } from "./database/db";
import { UserModel } from "./models";
import { IUserRepository, UserRepository } from "./repository";
import Dataloader from "dataloader";

interface IUserService {
  userById(id: string): Promise<UserModel | null>;
  allUsers(): Promise<UserModel[]>;
  createUser({ id, name }: { id: string; name: string }): Promise<UserModel>;
  createFriendship({
    userIdOne,
    userIdTwo,
  }: {
    userIdOne: string;
    userIdTwo: string;
  }): Promise<UserModel>;
}

class UserService implements IUserService {
  private readonly userRepository: IUserRepository;
  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
  }

  public async userById(id: string): Promise<UserModel | null> {
    return this.userRepository.userById(id);
  }

  public async allUsers(): Promise<UserModel[]> {
    return this.userRepository.allUsers();
  }

  public async createUser({ id, name }: { id: string; name: string }): Promise<UserModel> {
    return this.userRepository.createUser({
      id,
      name,
    });
  }

  public async createFriendship({
    userIdOne,
    userIdTwo,
  }: {
    userIdOne: string;
    userIdTwo: string;
  }): Promise<UserModel> {
    return this.userRepository.createFriendship({
      userIdOne,
      userIdTwo,
    });
  }
}

class UserServiceWithDataloader implements IUserService {
  private readonly userRepository: IUserRepository;
  private readonly dataloader: Dataloader<string, UserModel>;
  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
    this.dataloader = new Dataloader((keys) => {
      return this.getUsersByIds(keys);
    });
  }

  private async getUsersByIds(ids: readonly string[]) {
    return this.userRepository.usersByIds(ids);
  }

  public async userById(id: string): Promise<UserModel | null> {
    return this.dataloader.load(id);
  }

  public async allUsers(): Promise<UserModel[]> {
    return this.userRepository.allUsers();
  }

  public async createUser({ id, name }: { id: string; name: string }): Promise<UserModel> {
    return this.userRepository.createUser({
      id,
      name,
    });
  }

  public async createFriendship({
    userIdOne,
    userIdTwo,
  }: {
    userIdOne: string;
    userIdTwo: string;
  }): Promise<UserModel> {
    return this.userRepository.createFriendship({
      userIdOne,
      userIdTwo,
    });
  }
}

export interface Services {
  userService: IUserService;
}

export function initServices(db: DB): Services {
  const userRepository = new UserRepository(db);
  const _userService = new UserService(userRepository);
  const _userServiceWithDataloader = new UserServiceWithDataloader(userRepository);
  return {
    userService: _userServiceWithDataloader,
  };
}
