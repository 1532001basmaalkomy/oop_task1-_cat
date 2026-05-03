/**
 *  الكلاس ده هو "الأب  عملناه Abstract يعني م ينفعش تاخد منه نسخة
 * هو موجود بس عشان يورث صفاته للموظف والطالب.
 */
class Person {
    name;
    age;
  constructor(name, age) {
    // لو حد حاول يقول new Person()، الـ constructorيرمي خطأ
    if (this.constructor === Person) {
      throw new Error("ERROR");
    }
    this.name = name;
    this.age = age;
  }
    //عشان اقدر اتحكم في الداتا ال داخله
    get name() { return this.name; }
  set name(value) { this.name = value; }
// Overriding
  // دالة بنكتبها هنا ولما الولاد يورثوها، كل واحد بيغيرها بطريقته
  displayInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}
class Course {
  constructor(courseName, grade) {
    this.courseName = courseName;
    this.grade = grade;
  }
}
// ده في الموظف مش هيورثها
let EmployeeMixin = {
  showSalary() { console.log(`salary is ${this.salary}`); },
  increaseSalary(amount) { 
    this.salary += amount; 
    console.log(`Total salary: ${this.salary}`); 
  }
};
class Employee extends Person {
  //  Static variable
  // عداد بيعد الموظفين، ده خاص "بالكلاس" نفسه مش بكل موظف لوحده
  static employeeCount = 0;
  constructor(name, age, salary) {
    super(name, age); // بننادي الأب (Person) عشان يظبط الاسم والسن
    this.salary = salary;
    Employee.employeeCount++; // كل ما موظف جديد يتعمل، العداد يزيد
  }

  // [1] Static Method
  // دالة بتخص الشركة (الكلاس) مش موظف معين، بتناديها باسم الكلاس علطول
// Static=. عشان تشتغل محتاجه new,member=>محتاجه object
    static displayHRRules() {
    console.log("RULES");
  }
  // [3] Overriding
  displayInfo() {
    console.log(`name ${this.name}, salary ${this.salary}`);
  }

  // [4] Overloading Simulation (استخدام Default parameters)
  // الـ JS مفيهاش Overloading حقيقي، فبنحط قيم افتراضية عشان الدالة تشتغل بكذا طريقة
  calculateTax(taxRate = 0.1) {
    console.log(`taxrate ${this.salary * taxRate}`);
  }
}

Object.assign(Employee.prototype, EmployeeMixin);

/**
 * الطالب بيورث من Person وعنده مصفوفة كورسات
 */
class Student extends Person {
  constructor(name, age) {
    super(name, age);
    this.courses = [];
  }
  addCourse(title, grade) {
    this.courses.push(new Course(title, grade));
  }
  // Overriding
  displayInfo() {
    console.log(`[طالب] الاسم: ${this.name}, عدد الكورسات: ${this.courses.length}`);
  }
}
// بنستخدم الـ Freeze عشان نمنع أي حد إنه يورث من الـ Student (كده الكلاس اتقفل)
Object.freeze(Student);

/**
 *  Literal Object
 * ليه بنحتاجه؟ لما نكون عايزين أوبجيكت "واحد بس" (نسخة وحيدة) مش محتاجين نعمل منها كلاس
 * الفرق بينه وبين الكلاس: الكلاس هو  اللي بنطلع منه كذا نسخة، الـ Literal هو النسخة نفسها
 */
const ScientificDepartment = {
  name: "Computer Science",
  address: {
    city: "Cairo",
    street: "University Street",
 
  },
  display() {
    console.log(`Dept: ${this.name}, , ${this.address.street}`);
  }
};

/**
 * 1. Interface: هو "عقد" بيجبر الكلاس إنه ينفذ دوال معينة.
 * 2. الفرق بين Interface و Abstract Class:
 *    - الـ Abstract ممكن يكون فيه كود حقيقي (Logic).
 *    - الـ Interface في لغات تانية مبيكونش فيه كود (بس أسماء دوال).
// interface :مش موجود في js
*/

Employee.displayHRRules(); 
const emp1 = new Employee("Basma", 22, 10000);
emp1.displayInfo(); 
emp1.showSalary(); 
emp1.calculateTax(); 
const std1 = new Student("Ahmed", 20);
std1.addCourse("GIS", "A+");
std1.displayInfo();
ScientificDepartment.display();
console.log("\nTotal Employee Count  " + Employee.employeeCount);