export enum ROLES {
  ADMIN = 'admin',
  SELLER = 'seller',
  CUSTOMER = 'customer',
}
export type User = {
  username: string;
  role: ROLES;
};

const nico: User = {
  username: 'Nico',
  role: ROLES.ADMIN,
};
console.log(nico);
