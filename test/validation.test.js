const { userSchema } = require('../validation/userSchema');
const { taskSchema, patchTaskSchema } = require('../validation/taskSchema');

describe('user object validation tests', () => {
  it("1. doesn't permit a trivial password", () => {
    const { error } = userSchema.validate(
      { name: 'Andy', email: 'andy@sample.com', password: 'password' },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'password'),
    ).toBeDefined();
  });

  it('2. user schema requires that an email be specified.', () => {
    const { error } = userSchema.validate(
      { name: 'Andy', password: 'Password1!' },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'email'),
    ).toBeDefined();
  });

  it('3. user schema does not accept an invalid email.', () => {
    const { error } = userSchema.validate(
      { name: 'Andy', email: 'not-an-email', password: 'Password1!' },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'email'),
    ).toBeDefined();
  });

  it('4. user schema requires a password.', () => {
    const { error } = userSchema.validate(
      { name: 'Andy', email: 'andy@sample.com' },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'password'),
    ).toBeDefined();
  });

  it('5. user schema requires name.', () => {
    const { error } = userSchema.validate(
      { email: 'andy@sample.com', password: 'Password1!' },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'name'),
    ).toBeDefined();
  });

  it('6. The name must be valid (3 to 30 characters).', () => {
    const { error } = userSchema.validate(
      { name: 'a'.repeat(31), email: 'bob@sample.com', password: 'Password1!' },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'name'),
    ).toBeDefined();
  });

  it('7. If validation is performed on a valid user object, error comes back falsy.', () => {
    const { error } = userSchema.validate(
      { name: 'Andy', email: 'andy@sample.com', password: 'Password1!' },
      { abortEarly: false },
    );
    expect(error).toBeFalsy();
  });
});

describe('taskSchema validation tests', () => {
  it('8. task schema requires a title.', () => {
    const { error } = taskSchema.validate(
      { isCompleted: false },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'title'),
    ).toBeDefined();
  });

  it('9. If an isCompleted value is specified, it must be valid.', () => {
    const { error } = taskSchema.validate(
      { title: 'Finish homework', isCompleted: 'not-a-boolean' },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === 'isCompleted'),
    ).toBeDefined();
  });

  it('10. If an isCompleted value is not specified but the rest of the object is valid, a default of false is provided by validation.', () => {
    const { value } = taskSchema.validate(
      { title: 'Finish homework' },
      { abortEarly: false },
    );
    expect(value.isCompleted).toBe(false);
  });

  it('11. If isCompleted in the provided object has the value true, it remains true after validation.', () => {
    const { value } = taskSchema.validate(
      { title: 'Finish homework', isCompleted: true },
      { abortEarly: false },
    );
    expect(value.isCompleted).toBe(true);
  });
});

describe('patchTaskSchema validation tests', () => {
  it('12. The patchTaskSchema does not require a title.', () => {
    const { error } = patchTaskSchema.validate(
      { isCompleted: true },
      { abortEarly: false },
    );
    expect(error).toBeFalsy();
  });

  it('13. If no value is provided for isCompleted this remains undefined in the returned value.', () => {
    const { value } = patchTaskSchema.validate(
      { title: 'Updated title' },
      { abortEarly: false },
    );
    expect(value.isCompleted).toBeUndefined();
  });
});
