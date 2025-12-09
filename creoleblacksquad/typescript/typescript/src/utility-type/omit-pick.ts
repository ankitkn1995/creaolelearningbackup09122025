import { User } from './utilitytype';

// Omit<T, K>
// creates a type by omitting a set of properties K from type T.
type UserProfile = Omit<User, 'city' | 'email'>;
interface IUserProfile extends Omit<User, 'city' | 'email' | 'name'> {}
let user1: UserProfile = {
  //   email: '',
  name: '',
  password: '',
  phone: '',
  adress: '',
  //   city: '',
};
//  Pick<T, K>
// creates a type by picking a set of properties K from type T
let user: IUserProfile = {
  //   email: '',
  //   name: '',
  password: '',
  phone: '',
  adress: '',
  //   city: '',
};
