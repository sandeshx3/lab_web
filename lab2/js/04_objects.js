// ============================================================
//  TOPIC 4: Objects
//  Creation, access, methods, shorthand, destructuring, nested
// ============================================================

function runObjects() {

  // ── Object Literal ────────────────────────────────────────
  const student = {
    name: "Alice",
    age: 22,
    course: "Computer Science",
    isEnrolled: true,
  };
  logger("── Object Literal ──", "title");
  logger(`name   = ${student.name}`);
  logger(`age    = ${student.age}`);
  logger(`course = ${student.course}`);

  // ── Dot vs Bracket Notation ───────────────────────────────
  logger("── Dot vs Bracket Notation ──", "title");
  logger(`dot:     student.name     = ${student.name}`);
  logger(`bracket: student["name"]  = ${student["name"]}`);

  const key = "course";
  logger(`dynamic: student[key]     = ${student[key]}  (key = "${key}")`);

  // ── Add / Update / Delete properties ─────────────────────
  student.gpa = 3.8;          // add
  student.age = 23;            // update
  delete student.isEnrolled;  // delete
  logger("── Add / Update / Delete ──", "title");
  logger(`After changes: ${JSON.stringify(student)}`);

  // ── Object Methods ────────────────────────────────────────
  const person = {
    firstName: "John",
    lastName: "Doe",
    fullName() {
      return `${this.firstName} ${this.lastName}`;
    },
    greet() {
      return `Hi, I'm ${this.fullName()}!`;
    },
  };
  logger("── Object Methods ──", "title");
  logger(`fullName() = ${person.fullName()}`);
  logger(`greet()    = ${person.greet()}`);

  // ── Property Shorthand ────────────────────────────────────
  const city = "Kathmandu";
  const country = "Nepal";
  const location = { city, country }; // same as { city: city, country: country }
  logger("── Property Shorthand ──", "title");
  logger(`location = ${JSON.stringify(location)}`);

  // ── Destructuring ─────────────────────────────────────────
  const { firstName, lastName } = person;
  logger("── Destructuring ──", "title");
  logger(`firstName = ${firstName}, lastName = ${lastName}`);

  // with rename alias
  const { firstName: fName, lastName: lName } = person;
  logger(`alias rename: fName = ${fName}, lName = ${lName}`);

  // ── Nested Objects ────────────────────────────────────────
  const university = {
    name: "Tribhuvan University",
    address: {
      street: "Kirtipur",
      city: "Kathmandu",
      country: "Nepal",
    },
    departments: ["CS", "IT", "Engineering"],
  };
  logger("── Nested Objects ──", "title");
  logger(`university.name         = ${university.name}`);
  logger(`university.address.city = ${university.address.city}`);
  logger(`first department        = ${university.departments[0]}`);

  // ── Object.keys / values / entries ───────────────────────
  const car = { make: "Toyota", model: "Corolla", year: 2022 };
  logger("── Object.keys / values / entries ──", "title");
  logger(`keys()    = [${Object.keys(car)}]`);
  logger(`values()  = [${Object.values(car)}]`);
  logger(`entries() = ${JSON.stringify(Object.entries(car))}`, "result");
}
