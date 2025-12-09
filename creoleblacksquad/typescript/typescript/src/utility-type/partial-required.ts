import { User } from './utilitytype';

// Partial<T>
// Make all properties in a type T optional.This is useful when we need to work with a object where some fields may be missing.
// it will create type with all fields optional
type UserPartial = Partial<User>;
// modify type with field required
type UserPartialModified = Partial<User> & { name: string };

let user1: UserPartialModified = { name: '' };

// Required<T> 
// opposite of Partial, this makes all propeties of type T required.
// it will create type with all field required
type UserRequired = Required<User>;
// modify type with make field optional
type UserRequiredModified = Required<User> & { city?: string }; // it will dont work i need to clarify logic
let user2: UserRequiredModified = {
  name: '',
  email: '',
  city: '',
  adress: '',
  password: '',
  phone: '',
};
