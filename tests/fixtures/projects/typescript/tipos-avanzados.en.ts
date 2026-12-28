interface SignUp {
  username: string;
  age: number;
  accepts: boolean;
}

type Validators<T> = {
  [K in keyof T as `check${Capitalize<string & K>}`]: (value: T[K]) => boolean;
};

type TextFields<T> = {
  [K in keyof T]: T[K] extends string ? K : never;
}[keyof T];

type Message = `error-${keyof SignUp}`;

const validators: Validators<SignUp> = {
  checkUsername: (v) => v.trim().length >= 3,
  checkAge: (v) => v >= 13,
  checkAccepts: (v) => v,
};

const textField: TextFields<SignUp> = "username";

function review(r: SignUp): Message[] {
  const errors: Message[] = [];
  if (!validators.checkUsername(r.username)) errors.push("error-username");
  if (!validators.checkAge(r.age)) errors.push("error-age");
  if (!validators.checkAccepts(r.accepts)) errors.push("error-accepts");
  return errors;
}

const requests: SignUp[] = [
  { username: "marta", age: 30, accepts: true },
  { username: "jo", age: 15, accepts: true },
  { username: "leo", age: 11, accepts: false },
];

for (const request of requests) {
  const errors = review(request);
  const status = errors.length === 0 ? "accepted" : errors.join(", ");
  console.log(`${request[textField]}: ${status}`);
}

console.log(`Validators: ${Object.keys(validators).join(" ")}`);
