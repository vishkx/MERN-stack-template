// Bun has bcrypt built in, so no native package is needed.
// Hashes made by the "bcrypt" package still verify.
export const hashPassword = (password) =>
  Bun.password.hash(password, { algorithm: "bcrypt", cost: 10 });

export const comparePassword = (password, hash) =>
  Bun.password.verify(password, hash);
